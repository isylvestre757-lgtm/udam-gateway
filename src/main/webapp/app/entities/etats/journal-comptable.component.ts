import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { JournalService } from '../journal';
import { ActivatedRoute, Router } from '@angular/router';
import { EtatsService } from './etats.service';
import { HttpResponse } from '@angular/common/http';
import { NgbDatepickerConfig, NgbDateParserFormatter, NgbCalendar } from '@ng-bootstrap/ng-bootstrap';
import { NgbDateFRParserFormatter } from '../../../app/shared/util/dateformat';
import { DatePipe } from '@angular/common';
import { IEtatJournalComptable } from 'app/shared/model/etats.journal-comptable';
import { IEtat } from 'app/shared/model/etats.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import jsPDF from 'jspdf';
import * as htmlToImage from 'html-to-image';
import jspdf from 'jspdf';
import htmlToPdfmake from 'html-to-pdfmake';
import pdfMake from "pdfmake/build/pdfmake";
import * as XLSX from 'xlsx';
import pdfFonts from "pdfmake/build/vfs_fonts";
pdfMake.vfs = pdfFonts.pdfMake.vfs;


@Component({
  selector: 'jhi-journal-comptable',
  templateUrl: './journal-comptable.component.html',
  styleUrls: ['./etats.scss'],
  providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }],
})
export class JournalComptableComponent implements OnInit {
  id_structure_connect?: number;
  dateDebut?: string;
  dateFin?: string;
  isSaving?: boolean;
  etat?: IEtat;
  etats?: IEtatJournalComptable[];
  journalComptable?: IEtat;
  predicate!: string;
  previousPage: any;
  reverse?: boolean;
  totalDebit?: number;
  totalCredit?: number;
  html?: string;
  allItemsSelected = false;
  @ViewChild('TabJournal')
  gen?: ElementRef;
  fmt?: string;

  constructor(
    protected etatService: EtatsService,
    protected activatedRoute: ActivatedRoute,
    private stateStorageService: StateStorageService,
    protected router: Router,
    public datePipe: DatePipe
  ) {}

  ngOnInit(): void {
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    this.today();
    this.previousMonth();
    this.recherche();
  }

  recherche(): void {
    if (this.dateDebut !== undefined && this.dateFin !== undefined && this.id_structure_connect) {
      this.etatService.findJournalComptable(this.dateDebut, this.dateFin, this.id_structure_connect).subscribe(res => {
        if (res.body) {
          this.etats = res.body;
          this.totalCredit = 0;
          this.totalDebit = 0;

          for (const e of this.etats) {
            if (e.compteEcriture) {
              e.nombre = e?.compteEcriture?.length;

              for (const c of e.compteEcriture) {
                if (c.debit) {
                  this.totalDebit += Number.parseInt(c.debit, 10);
                }
                if (c.credit) {
                  this.totalCredit += Number.parseInt(c.credit, 10);
                }
              }
            }
          }
        }
      });
    }
  }

  Imprimer(): void {
    const node = <HTMLElement>document.getElementById('TabJournal');

    const doc = new jsPDF('p', 'mm', 'a4');
    const file = 'JournalComptable';

    htmlToImage
      .toPng(node)
      .then(function (dataUrl) {
        const img = new Image();
        img.src = dataUrl;
        const bufferX = 5;
        const bufferY = 5;
        const imgProps = (<any>doc).getImageProperties(img);
        const pdfWidth = doc.internal.pageSize.getWidth() - 2 * bufferX;
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        doc.addImage(img, 'PNG', bufferX, bufferY, pdfWidth, pdfHeight, undefined, 'FAST');
        doc.save(file);
      })
      .catch(function (error) {
        console.error('oops, something went wrong!', error);
      });
  }


  printDiv(TabJournal: any) : void{
    if(TabJournal && document){

      const popupWin = window.open('', '_blank', 'width=1080,height=595');
      const printContents = document.getElementById(TabJournal)!.innerHTML;
      const printHead = document.head.innerHTML;
      if(popupWin){
        popupWin.document
        .write(`<html>
         ${printHead}
        <body onload="window.print();">${printContents}</body></html>`);
        popupWin.document.close();
      }
    }
  }

  fireEvent() : void{
    const element = document.getElementById('journal-comptable');
    const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(element);
  
    /* new format */
    this.fmt = "0.00";
    /* change cell format of range B2:D4 */
    const range = { s: { r: 1, c: 1 }, e: { r: 2, c: 100000 } };
    for (let R = range.s.r; R <= range.e.r; ++R) {
      for (let C = range.s.c; C <= range.e.c; ++C) {
        const cell = ws[XLSX.utils.encode_cell({ r: R, c: C })];
        if (!cell || cell.t !== "n"){continue;}  // only format numeric cells
        cell.z = this.fmt;
      }
    }
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    this.fmt = "@";
    wb.Sheets["Sheet1"]["F"] = this.fmt;
  
    /* save to file */
    XLSX.writeFile(wb, "Journal-Comptable.xlsx");
  }

  public downloadAsPDF(): void {
    if(this.gen){
      const pdfTable = this.gen.nativeElement;
      const html = htmlToPdfmake(pdfTable.document.getElementById('TabJournal')!.innerHTML);
      const documentDefinition = { content: html };
      pdfMake.createPdf(documentDefinition).download();
    }
  }

  sort(): any {
    const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }

  previousState(): void {
    window.history.back();
  }

  previousMonth(): void {
    const dateFormat = 'yyyy-MM-dd';
    let fromDate: Date = new Date();

    if (fromDate.getMonth() === 0) {
      fromDate = new Date(fromDate.getFullYear() - 1, 11, fromDate.getDate());
    } else {
      fromDate = new Date(fromDate.getFullYear(), fromDate.getMonth() - 1, fromDate.getDate());
    }

    this.dateDebut = this.datePipe.transform(fromDate, dateFormat) ?? '';
  }

  today(): void {
    const dateFormat = 'yyyy-MM-dd';
    // Today + 1 day - needed if the current day must be included
    const today: Date = new Date();
    today.setDate(today.getDate() + 1);
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    this.dateFin = this.datePipe.transform(date, dateFormat) ?? '';
  }

  protected onError(errorMessage: string): void {
    // this.jhiAlertService.error(errorMessage, null, null);
    console.log('errorMessage', errorMessage);
  }
}

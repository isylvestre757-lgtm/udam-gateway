import { Component, OnInit } from '@angular/core';
import { AssureurService } from '../assureur/assureur.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { CompteService } from '../compte';
import { EtatsService } from './etats.service';
import { EtatBalanceGenerale, IEtatBalanceGenerale } from 'app/shared/model/etat-balance-generale.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import * as htmlToImage from 'html-to-image';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';

@Component({
  selector: 'jhi-compte-resultat',
  templateUrl: './balance-generale.component.html',
  styleUrls: ['./compteres.scss'],
})
export class BalanceGeneraleComponent implements OnInit {
  id_structure_connect?: number;
  id_type_structure_connect?: number;
  balanceGenerales?: IEtatBalanceGenerale[];

  montantDebitExoN?: number;
  montantCreditExoN?: number;
  montantDebitExoNmoins1?: number;
  montantCreditExoNmoins1?: number;

  fileName?: string;
  fmt?:string;

  constructor(
    private stateStorageService: StateStorageService,
    protected assureurService: AssureurService,
    protected compteService: CompteService,
    protected etatsService: EtatsService
  ) {}

  ngOnInit(): void {
    this.montantDebitExoN = 0;
    this.montantCreditExoN = 0;
    this.montantDebitExoNmoins1 = 0;
    this.montantCreditExoNmoins1 = 0;
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // ID Structure du user connecté
    this.id_type_structure_connect = this.stateStorageService.getUserInfos().idTypeStructure; // ID Structure du user connecté
    if (this.id_structure_connect && this.id_type_structure_connect) {
      this.etatsService.findBalanceGenerale(this.id_structure_connect, this.id_type_structure_connect).subscribe(
        (res: HttpResponse<EtatBalanceGenerale[]>) => {
          if (res.body) {
            this.findBalanceGeneraleSuccess(res.body);
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }
  }

  findBalanceGeneraleSuccess(data: EtatBalanceGenerale[]): void {
    this.balanceGenerales = new Array<EtatBalanceGenerale>();
    this.balanceGenerales = data;
    /** BIG MONTANT TOTAL **/
    this.montantDebitExoN = 0;
    this.montantDebitExoNmoins1 = 0;
    this.montantCreditExoN = 0;
    this.montantCreditExoNmoins1 = 0;
    for (const c of data) {
      if (c.montantTotalDebitN !== undefined) {
        this.montantDebitExoN = this.montantDebitExoN + c.montantTotalDebitN;
      }
      if (c.montantTotalCreditN !== undefined) {
        this.montantCreditExoN = this.montantCreditExoN + c.montantTotalCreditN;
      }

      if (c.montantTotalDebitNmoins1 !== undefined) {
        this.montantDebitExoNmoins1 = this.montantDebitExoNmoins1 + c.montantTotalDebitNmoins1;
      }

      if (c.montantTotalCreditNmoins1 !== undefined) {
        this.montantCreditExoNmoins1 = this.montantCreditExoNmoins1 + c.montantTotalCreditNmoins1;
      }
    }
  }

  Imprimer(): void {
    const node = <HTMLElement>document.getElementById('TabBalanceGenerale');

    const doc = new jsPDF('p', 'mm', 'a4');
    const file = 'BalanceGenerale';

    htmlToImage
      .toPng(node)
      .then(function (dataUrl) {
        const img = new Image();
        img.src = dataUrl;
        const bufferX = 10;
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

  ExportExcel(): void {
    this.fileName = 'BalanceGeneale.xlsx';
    const element = document.getElementById('balance-generale');
    const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(element);

    // generate workbook and add the worksheet 
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    // save to file
    XLSX.writeFile(wb, this.fileName); 
}

htmlTableToExcel(type: any) : void{
  const data = document.getElementById('balance-generale');
  console.log(data);
  const excelFile = XLSX.utils.table_to_book(data);
  XLSX.write(excelFile, { bookType: type, bookSST: true, type: 'base64' });
  XLSX.writeFile(excelFile, 'ExportedFile:Balance-Generale.xlsx');
 }

 fireEvent() : void{
  const element = document.getElementById('balance-generale');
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
  XLSX.writeFile(wb, "Balance-Generale.xlsx");
}

  protected onError(errorMessage: string): void {
    // this.jhiAlertService.error(errorMessage, null, null);
    console.log('errorMessage', errorMessage);
  }
}

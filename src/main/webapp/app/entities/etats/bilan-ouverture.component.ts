import { Component, OnInit } from '@angular/core';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { EtatsService } from './etats.service';
import { ExerciceService } from '../exercice';
import { BilanOuverture, IBilanOuverture } from '../bilan-ouverture/model/bilan-ouverture.model';
import { IExercice } from '../exercice/model/exercice.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { AssureurService } from '../assureur/service/assureur.service';
import { IStructure } from 'app/shared/model/structure.model';
import jsPDF from 'jspdf';
import * as htmlToImage from 'html-to-image';
import * as XLSX from 'xlsx';

@Component({
  selector: 'jhi-bilan-ouverture',
  templateUrl: './bilan-ouverture.component.html',
  styleUrls: ['./ouverture.scss'],
})
export class BilanOuvertureComponent implements OnInit {
  id_user_connect?: number;
  id_structure_connect?: number;
  lib_structure_connect?: string;
  code_structure_connect?: string;
  adr_structure_connect?: string;

  montantActif?: number;
  montantPassif?: number;
  montantActifFormat?: number;
  montantGeneralActif?: number;

  montantGeneralPassif?: number;

  // bilanOuvertures: IBilanOuverture[];
  bilanOuverturesActif?: IBilanOuverture[];
  bilanOuverturesPassif?: IBilanOuverture[];

  exercices?: IExercice[];
  exercice?: IExercice;

  fileName?: string;
  fmt?: string;

  constructor(
    private stateStorageService: StateStorageService,
    protected assureurService: AssureurService,
    protected etatsService: EtatsService,
    protected exerciceService: ExerciceService
  ) {}

  ngOnInit(): void {
    this.montantActif = 0;
    this.montantPassif = 0;
    // console.log('AFFICHAGE DES INFOS USER CONNECTE *********', this.stateStorageService.getUserInfos());
    this.id_user_connect = this.stateStorageService.getUserInfos().id; // ID User connecté
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // ID Structure du user connecté
    // this.lib_structure_connect = this.stateStorageService.getUserInfos().libelleStructure; //LIBELLE Structure du user connecté
    this.code_structure_connect = this.stateStorageService.getUserInfos().codeStructure; // CODE Structure du user connecté

    // RECUPERATION STRUCTURE CONNECTEE
    if (this.id_structure_connect) {
      this.assureurService.findStructure(this.id_structure_connect).subscribe(
        (res: HttpResponse<IStructure>) => {
          if (res.body) {
            this.structureSuccess(res.body);
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );

      this.exerciceService.queryByStructure({ structureId: this.id_structure_connect }).subscribe((res: HttpResponse<IExercice[]>) => {
        if (res.body) {
          this.exercices = res.body;
          console.log(this.exercices);
        }
      });
    }

    /** KFS BILAN OUVERTURE **/
    // this.bilanActif(2019);
    // this.bilanPassif(2019);
  }

  bilanActif(exer: string): void {
    this.etatsService
      .findBilanOuvertureExercice({
        structureId: this.id_structure_connect,
        typeRessource: 'ACTIFS',
        exercice: exer,
        // typeRessourcep: TypeRessource.PASSIF
      })
      .subscribe(
        (res: HttpResponse<BilanOuverture[]>) => {
          if (res.body) {
            this.findBilanOuvertureACTIF(res.body);
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
  }

  bilanPassif(exer: string): void {
    this.etatsService
      .findBilanOuvertureExercice({
        structureId: this.id_structure_connect,
        typeRessource: 'PASSIFS',
        exercice: exer,
      })
      .subscribe(
        (res: HttpResponse<BilanOuverture[]>) => {
          if (res.body) {
            this.findBilanOuverturePASSIF(res.body);
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
  }

  findBilanOuvertureACTIF(data: BilanOuverture[]): void {
    this.bilanOuverturesActif = new Array<BilanOuverture>();
    this.bilanOuverturesActif = [];
    this.montantActif = 0;

    for (const b of data) {
      /** KFS MONTANT TOTAL **/
      if (b.montant) {
        this.montantActif = this.montantActif + b.montant;
        this.bilanOuverturesActif.push(b);
        console.log('ma xxool', this.montantActif);
      }
    }
  }

  findBilanOuverturePASSIF(data: BilanOuverture[]): void {
    this.bilanOuverturesPassif = new Array<BilanOuverture>();
    this.bilanOuverturesPassif = [];
    this.montantPassif = 0;

    for (const b of data) {
      /** KFS MONTANT TOTAL **/
      if (b.montant) {
        this.montantPassif = this.montantPassif + b.montant;
        this.bilanOuverturesPassif.push(b);
      }
    }
  }

  Imprimer(): void {
    const node = <HTMLElement>document.getElementById('TabBilan');

    const doc = new jsPDF('p', 'mm', 'a4');
    const file = 'BilanOuverture';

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

  ExportExcel(): void {
    this.fileName = 'Bilan-Ouverture.xlsx';
    const element = document.getElementById('bilan-ouverture');
    const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(element);

    // generate workbook and add the worksheet
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    // save to file
    XLSX.writeFile(wb, this.fileName);
  }

  htmlTableToExcel(type: any): void {
    const data = document.getElementById('bilan-ouverture');
    const excelFile = XLSX.utils.table_to_book(data);
    XLSX.write(excelFile, { bookType: type, bookSST: true, type: 'base64' });
    XLSX.writeFile(excelFile, 'ExportedFile:Bilan-Ouverture.xlsx');
  }

  fireEvent(): void {
    const element = document.getElementById('bilan-ouverture');
    const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(element);

    /* new format */
    this.fmt = '0.00';
    /* change cell format of range B2:D4 */
    const range = { s: { r: 1, c: 1 }, e: { r: 2, c: 100000 } };
    for (let R = range.s.r; R <= range.e.r; ++R) {
      for (let C = range.s.c; C <= range.e.c; ++C) {
        const cell = ws[XLSX.utils.encode_cell({ r: R, c: C })];
        if (!cell || cell.t !== 'n') {
          continue;
        } // only format numeric cells
        cell.z = this.fmt;
      }
    }
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    this.fmt = '@';
    wb.Sheets['Sheet1']['F'] = this.fmt;

    /* save to file */
    XLSX.writeFile(wb, 'Bilan-Ouverture.xlsx');
  }

  exportToExcel(): void {
    // Récupérer le contenu du tableau HTML
    const table = document.getElementById('bilan-ouverture');

    // Créer un nouveau classeur (Workbook) de SheetJS
    const wb = XLSX.utils.book_new();

    // Créer une feuille de calcul (Worksheet) et extraire les données du tableau
    const ws = XLSX.utils.table_to_sheet(table);

    // Ajouter la feuille de calcul au classeur
    XLSX.utils.book_append_sheet(wb, ws, 'Bilan Ouverture');

    // Générer le fichier Excel
    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });

    // Créer un blob à partir du contenu du fichier Excel
    const blob = new Blob([wbout], { type: 'application/octet-stream' });

    // Télécharger le fichier Excel
    const filename = 'bilan_ouverture.xlsx';
    if (navigator.msSaveBlob) {
      // Pour Internet Explorer
      navigator.msSaveBlob(blob, filename);
    } else {
      // Pour les autres navigateurs
      const link = document.createElement('a');
      if (link.download !== undefined) {
        // Utiliser l'API download si disponible
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    }
  }

  printDiv(TabJournal: any): void {
    if (TabJournal && document) {
      const popupWin = window.open('', '_blank', 'width=1080,height=595');
      const printContents = document.getElementById(TabJournal)!.innerHTML;
      const printHead = document.head.innerHTML;
      if (popupWin) {
        popupWin.document.write(`<html>
         ${printHead}
        <body onload="window.print();">${printContents}</body></html>`);
        popupWin.document.close();
      }
    }
  }

  getExercice(exercice: IExercice): void {
    console.log(exercice);
    if (exercice?.annee) {
      this.bilanActif(exercice?.annee);
      this.bilanPassif(exercice?.annee);
    }
  }

  trackExerciceById(index: number, item: IExercice): any {
    return item.id;
  }

  protected structureSuccess(data: IStructure): void {
    console.log('AFFICHAGE DES INFOS ADRESSE *********', data.adresse);
    this.adr_structure_connect = data.adresse;
    this.lib_structure_connect = data.libelle;
  }

  protected onError(errorMessage: string): void {
    // this.jhiAlertService.error(errorMessage, null, null);
    console.log('errorMessage', errorMessage);
  }
}

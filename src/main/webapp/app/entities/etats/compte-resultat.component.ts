import { Component, OnInit } from '@angular/core';
import { AssureurService } from '../assureur/assureur.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { CompteService } from '../compte';
import { IStructure } from 'app/shared/model/structure.model';
import { ICompte } from '../compte/model/compte.model';
import { EtatCompteResultat, IEtatCompteResultat } from 'app/shared/model/etat-compte-resultat.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { EtatsService } from './etats.service';
import jsPDF from 'jspdf';
import * as htmlToImage from 'html-to-image';
import * as XLSX from 'xlsx';

@Component({
  selector: 'jhi-compte-resultat',
  templateUrl: './compte-resultat.component.html',
  styleUrls: ['./compteres.scss'],
})
export class CompteResultatComponent implements OnInit {
  id_user_connect?: number;
  id_structure_connect?: number;
  lib_structure_connect?: string;
  code_structure_connect?: string;
  adr_structure_connect?: string;

  structure?: IStructure;
  comptesclasse6?: ICompte[];
  comptesclasse7?: ICompte[];
  comptesclasse8?: ICompte[];
  comptesclasse8F?: ICompte[];

  etatCRnew?: IEtatCompteResultat;
  comptesresultat7?: IEtatCompteResultat[];
  comptesresultat6?: IEtatCompteResultat[];
  comptesresultat8?: IEtatCompteResultat[];
  comptesresultat8F?: IEtatCompteResultat[];

  classe6?: string;
  classe7?: string;
  classe8?: string;
  typecompte?: string;

  montantAExoN?: number;
  montantAExoNmoins1?: number;
  montantBExoN?: number;
  montantBExoNmoins1?: number;
  montantNetExoN?: number;
  montantNetExoNmoins1?: number;

  alphabet: string[] = ['C', 'D', 'E', 'F'];
  fmt?:string;

  constructor(
    private stateStorageService: StateStorageService,
    protected assureurService: AssureurService,
    protected compteService: CompteService,
    protected etatsService: EtatsService
  ) {}

  ngOnInit(): void {
    this.montantAExoN = 0;
    this.montantAExoNmoins1 = 0;
    this.montantBExoN = 0;
    this.montantBExoNmoins1 = 0;
    this.montantNetExoN = 0;
    this.montantNetExoNmoins1 = 0;
    /** MYC **/
    this.classe6 = 'CLASSE 6';
    this.classe7 = 'CLASSE 7';
    this.classe8 = 'CLASSE 8';
    this.typecompte = 'PRIN';

    //console.log('AFFICHAGE DES INFOS USER CONNECTE *********', this.stateStorageService.getUserInfos());
    this.id_user_connect = this.stateStorageService.getUserInfos().id; //ID User connecté
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure du user connecté
    //this.lib_structure_connect = this.stateStorageService.getUserInfos().libelleStructure; //LIBELLE Structure du user connecté
    this.code_structure_connect = this.stateStorageService.getUserInfos().codeStructure; //CODE Structure du user connecté

    //RECUPERATION DES COMPTES PRINCIPAUX DE CLASSE 6
    this.compteService.queryComptesClasse(this.classe6, this.typecompte).subscribe(
      (res: HttpResponse<ICompte[]>) => {
        if (res.body) {
          this.comptesclasse6 = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    //RECUPERATION DES COMPTES PRINCIPAUX DE CLASSE 7
    this.compteService.queryComptesClasse(this.classe7, this.typecompte).subscribe(
      (res: HttpResponse<ICompte[]>) => {
        if (res.body) {
          this.comptesclasse7 = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    //RECUPERATION DES COMPTES PRINCIPAUX DE CLASSE 8
    this.compteService.queryComptesClasse(this.classe8, this.typecompte).subscribe(
      (res: HttpResponse<ICompte[]>) => {
        if (res.body) {
          this.comptesclasse8 = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    //RECUPERATION STRUCTURE CONNECTEE
    if (this.id_structure_connect) {
      this.assureurService.findStructure(this.id_structure_connect).subscribe(
        (res: HttpResponse<IStructure>) => {
          if (res.body) {
            this.structureSuccess(res.body);
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );

      /** BIG COMPTE RESULTAT CLASSE 7**/
      this.etatsService.findCompteResultat(this.id_structure_connect, this.classe7).subscribe(
        (res: HttpResponse<IEtatCompteResultat[]>) => {
          if (res.body) {
            this.findCompteResultat7Success(res.body);
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );

      /** BIG COMPTE RESULTAT CLASSE 6**/
      this.etatsService.findCompteResultat(this.id_structure_connect, this.classe6).subscribe(
        (res: HttpResponse<IEtatCompteResultat[]>) => {
          if (res.body) {
            this.findCompteResultat6Success(res.body);
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );

      /** BIG COMPTE RESULTAT CLASSE 8**/
      this.etatsService.findCompteResultat(this.id_structure_connect, this.classe8).subscribe(
        (res: HttpResponse<IEtatCompteResultat[]>) => {
          if (res.body) {
            this.findCompteResultat8Success(res.body);
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }
  }

  findCompteResultat7Success(data: IEtatCompteResultat[]): void {
    this.comptesresultat7 = new Array<IEtatCompteResultat>();
    /** BIG MONTANT A**/
    this.montantAExoN = 0;
    this.montantAExoNmoins1 = 0;
    if (this.comptesclasse7) {
      for (const cl of this.comptesclasse7) {
        this.etatCRnew = new EtatCompteResultat();
        this.etatCRnew.compteNumero = cl.numero;
        this.etatCRnew.comptePrincipal = cl;
        this.etatCRnew.montantTotalN = 0;
        this.etatCRnew.montantTotalNmoins1 = 0;

        for (const c of data) {
          if (cl.numero === c.compteNumero) {
            this.etatCRnew.montantTotalN = c.montantTotalN;
            this.etatCRnew.montantTotalNmoins1 = c.montantTotalNmoins1;
            if (c.montantTotalN) {
              this.montantAExoN = this.montantAExoN + c.montantTotalN;
            }
            if (c.montantTotalNmoins1) {
              this.montantAExoNmoins1 = this.montantAExoNmoins1 + c.montantTotalNmoins1;
            }

            break;
          }
        }
        this.comptesresultat7.push(this.etatCRnew);
      }
    }

    //this.montantNetExoN = this.montantNetExoN + this.montantAExoN;
  }

  findCompteResultat6Success(data: IEtatCompteResultat[]): void {
    this.comptesresultat6 = new Array<IEtatCompteResultat>();
    /** BIG MONTANT B**/
    this.montantBExoN = 0;
    this.montantBExoNmoins1 = 0;

    if (this.comptesclasse6) {
      for (const cl of this.comptesclasse6) {
        this.etatCRnew = new EtatCompteResultat();
        this.etatCRnew.compteNumero = cl.numero;
        this.etatCRnew.comptePrincipal = cl;
        this.etatCRnew.montantTotalN = 0;
        this.etatCRnew.montantTotalNmoins1 = 0;

        for (const c of data) {
          if (cl.numero === c.compteNumero) {
            this.etatCRnew.montantTotalN = c.montantTotalN;
            this.etatCRnew.montantTotalNmoins1 = c.montantTotalNmoins1;
            if (c.montantTotalN) {
              this.montantBExoN = this.montantBExoN + c.montantTotalN;
            }
            if (c.montantTotalNmoins1) {
              this.montantBExoNmoins1 = this.montantBExoNmoins1 + c.montantTotalNmoins1;
            }

            break;
          }
        }
        this.comptesresultat6.push(this.etatCRnew);
      }
    }

    //this.montantNetExoN = this.montantNetExoN + this.montantBExoN;
  }

  findCompteResultat8Success(data: IEtatCompteResultat[]): void {
    //FILTRER LES TROIS COMPTES 84 - 88 - 83 DE LA CLASSE 8 DU COMPTE RESULTAT
    this.comptesresultat8F = data.filter(compte => {
      if (
        compte?.comptePrincipal?.numero &&
        (compte.comptePrincipal.numero === '84' || compte.comptePrincipal.numero === '88' || compte.comptePrincipal.numero === '83')
      ) {
        return true;
      } else {
        return false;
      }
    });

    this.comptesresultat8 = new Array<IEtatCompteResultat>();
    //** BIG MONTANT A-B+C+D-E **/
    this.montantNetExoN = 0;
    this.montantNetExoNmoins1 = 0;
    if (this.montantAExoN && this.montantBExoN) {
      this.montantNetExoN = this.montantAExoN - this.montantBExoN;
    }
    if (this.montantAExoNmoins1 && this.montantBExoNmoins1) {
      this.montantNetExoNmoins1 = this.montantAExoNmoins1 - this.montantBExoNmoins1;
    }

    if (this.comptesclasse8) {
      for (const cl of this.comptesclasse8) {
        this.etatCRnew = new EtatCompteResultat();
        this.etatCRnew.compteNumero = cl.numero;
        this.etatCRnew.comptePrincipal = cl;
        this.etatCRnew.montantTotalN = 0;
        this.etatCRnew.montantTotalNmoins1 = 0;

        for (const c of this.comptesresultat8F) {
          if (cl.numero === c?.comptePrincipal?.numero && c?.comptePrincipal?.numero === '84') {
            this.etatCRnew.montantTotalN = c.montantTotalN;
            this.etatCRnew.montantTotalNmoins1 = c.montantTotalNmoins1;
            if (c.montantTotalN) {
              this.montantNetExoN = this.montantNetExoN + c.montantTotalN; //C
            }
            if (c.montantTotalNmoins1) {
              this.montantNetExoNmoins1 = this.montantNetExoNmoins1 + c.montantTotalNmoins1; //C
            }
          } else {
            if (cl.numero === c?.comptePrincipal?.numero && c?.comptePrincipal?.numero === '88') {
              this.etatCRnew.montantTotalN = c.montantTotalN;
              this.etatCRnew.montantTotalNmoins1 = c.montantTotalNmoins1;
              if (c.montantTotalN) {
                this.montantNetExoN = this.montantNetExoN + c.montantTotalN; //D
              }
              if (c.montantTotalNmoins1) {
                this.montantNetExoNmoins1 = this.montantNetExoNmoins1 + c.montantTotalNmoins1; //D
              }
            } else {
              if (cl.numero === c?.comptePrincipal?.numero && c?.comptePrincipal?.numero === '83') {
                this.etatCRnew.montantTotalN = c.montantTotalN;
                this.etatCRnew.montantTotalNmoins1 = c.montantTotalNmoins1;
                if (c.montantTotalN) {
                  this.montantNetExoN = this.montantNetExoN - c.montantTotalN; //E
                }
                if (c.montantTotalNmoins1) {
                  this.montantNetExoNmoins1 = this.montantNetExoNmoins1 - c.montantTotalNmoins1; //E
                }
              }
            }
          }
        }
        if (cl.numero === '84' || cl.numero === '88' || cl.numero === '83') {
          this.comptesresultat8.push(this.etatCRnew);
        }
      }
    }
  }

  Imprimer(): void {
    const node = <HTMLElement>document.getElementById('TabCompteResultat');

    const doc = new jsPDF('p', 'mm', 'a4');
    const file = 'CompteResultatAllege';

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
    const element = document.getElementById('compte-resultat');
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
    XLSX.writeFile(wb, "Compte-Resultat.xlsx");
  }

  protected structureSuccess(data: IStructure): void {
    //console.log('AFFICHAGE DES INFOS ADRESSE *********', data.adresse);
    this.adr_structure_connect = data.adresse;
    this.lib_structure_connect = data.libelle;
  }

  protected onError(errorMessage: string): void {
    // this.jhiAlertService.error(errorMessage, null, null);
    console.log('errorMessage', errorMessage);
  }
}

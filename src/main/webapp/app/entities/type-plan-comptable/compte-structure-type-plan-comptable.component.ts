import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { CompteAssureurDeleteDialogComponent } from './compte-assureur-delete-dialog.component';
import { ICompteRegime } from '../compte-regime/compte-regime.model';
import { CompteStructure, ICompteStructure } from '../compte-structure/compte-structure.model';
import { CompteStructureService } from '../compte-structure/compte-structure.service';
import { CompteRegimeService } from '../compte-regime/compte-regime.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ITypePlanComptable } from './model/type-plan-comptable.model';

@Component({
  selector: 'jhi-compte-structure-type-plan-comptable',
  templateUrl: './compte-structure-type-plan-comptable.component.html',
})
export class CompteStructureTypePlanComptableComponent implements OnInit, OnDestroy {
  typePlanComptable!: ITypePlanComptable;
  comptesTPCRegime?: ICompteRegime[];

  comptesAssureurs?: ICompteStructure[];
  comptesSelected?: ICompteRegime[];
  id_type_structure_connect?: number;
  id_structure_connect?: number;
  isSaving?: boolean;

  ngbModalRef?: NgbModalRef;
  eventSubscriber?: Subscription;
  allIsChecked?: boolean;
  constructor(
    protected activatedRoute: ActivatedRoute,
    // protected jhiAlertService: JhiAlertService,
    protected compteStructureService: CompteStructureService,
    protected compteRegimeService: CompteRegimeService,
    private stateStorageService: StateStorageService,
    private modalService: NgbModal
  ) {}

  ngOnInit(): void {
    this.allIsChecked = false;
    this.isSaving = true;

    this.id_type_structure_connect = this.stateStorageService.getUserInfos().idTypeStructure; // L'Id du régime
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // L'Id Structure du régime
    this.comptesSelected = [];

    this.activatedRoute.data.subscribe(({ typePlanComptable }) => {
      this.typePlanComptable = typePlanComptable;
      console.log('   !!!!!!!!!!!!!!!!!  ', this.typePlanComptable);
      this.loadAll();
    });

    // this.registerChangeInCompteStructureTypePlanComptable();
  }

  loadAll(): void {
    if (this.id_type_structure_connect) {
      this.compteRegimeService.findByTypeStructure(this.id_type_structure_connect).subscribe(
        (res: HttpResponse<ICompteRegime[]>) => {
          const lisCompteRegimes = res.body;
          this.comptesTPCRegime = [];
          this.comptesAssureurs = [];
          if (this.id_structure_connect) {
            this.compteStructureService.findByStructure(this.id_structure_connect).subscribe(
              (respons: HttpResponse<ICompteStructure[]>) => {
                const compteStructures = respons.body;
                this.comptesTPCRegime = [];
                if (lisCompteRegimes) {
                  for (const cpt of lisCompteRegimes) {
                    cpt.isChecked = false;
                    if (compteStructures) {
                      for (const cptStr of compteStructures) {
                        if (cptStr?.compte?.id === cpt?.compte?.id) {
                          cpt.isChecked = true;
                          break;
                        }
                      }
                      if (!cpt.isChecked) {
                        this.comptesTPCRegime.push(cpt);
                      }
                    }
                  }
                  if (compteStructures) {
                    this.comptesAssureurs = [];
                    for (const cptStr of compteStructures) {
                      cptStr.isChecked = true;
                      this.comptesAssureurs.push(cptStr);
                    }
                  }

                  console.log('  ---  ', this.comptesAssureurs);
                }
              },
              (respons: HttpErrorResponse) => {
                console.log('  ---  HttpErrorResponse', respons);
              }
            );
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }
  }

  previousState(): void {
    window.history.back();
  }

  add(compteRegime: ICompteRegime): void {
    this.isSaving = false;
    if (this.comptesSelected) {
      if (compteRegime.isChecked) {
        this.comptesSelected.push(compteRegime);
      } else {
        this.comptesSelected = this.comptesSelected.filter(item => item !== compteRegime);
      }
    }
  }
  addAll(): void {
    this.comptesSelected = [];
    // console.log(' ::::::::::::::::::::::  this.allIsChecked ::::::::::::::', this.comptesTPCRegime);
    if (this.allIsChecked === true) {
      if (this.comptesTPCRegime) {
        for (const cptReg of this.comptesTPCRegime) {
          cptReg.isChecked = true;
          this.comptesSelected.push(cptReg);
        }
      }

      this.isSaving = false;
    } else {
      this.isSaving = true;
      if (this.comptesTPCRegime) {
        for (const cptReg of this.comptesTPCRegime) {
          cptReg.isChecked = false;
        }
      }
    }
  }

  save(): void {
    if (this.comptesTPCRegime) {
      for (const cpt of this.comptesTPCRegime) {
        const compteStructure = new CompteStructure();
        compteStructure.structureId = this.id_structure_connect;
        compteStructure.compte = cpt.compte;
        compteStructure.solde = 0.0;
        compteStructure.estFeuille = cpt?.compte?.feuille;
        console.log(' :::::  COMPTE STRUCTURE :::::', compteStructure);
        if (cpt.isChecked) {
          if (cpt?.compte?.compteAffilie !== undefined && cpt.compte.compteAffilie !== null) {
            console.log(' !!!!!!! ', cpt);

            for (const cmpt of this.comptesTPCRegime) {
              console.log('   COMPTE AFFILIE ----', cmpt);
              console.log('   COMPTE AFFILIE +++', cpt);
              if (cpt.compte.compteAffilie.id === cmpt?.compte?.id && !cmpt.isChecked) {
                console.log('   COMPTE AFFILIE ::::', cmpt);
                // this.jhiAlertService.warning("Veuillez d'abord activé le compte affilié : " + cmpt?.compte?.numero, null, null);
              } else if (cmpt.compte && cpt.compte.compteAffilie.id === cmpt.compte.id && cmpt.isChecked) {
                this.compteStructureService.create(compteStructure).subscribe(
                  (res: HttpResponse<ICompteStructure>) => {
                    //     this.onSaveSuccess();
                    console.log('   HttpResponse ::::', res);
                  },
                  (res: HttpErrorResponse) => {
                    console.log('   HttpErrorResponse ::::', res);
                  }
                );
              }
            }
          } else {
            this.compteStructureService.create(compteStructure).subscribe(
              (res: HttpResponse<ICompteStructure>) => {
                //     this.onSaveSuccess();
                console.log('   HttpResponse ::::', res);
              },
              (res: HttpErrorResponse) => {
                console.log('   HttpErrorResponse ::::', res);
              }
            );
          }
        } else {
          if (this.id_structure_connect && compteStructure?.compte?.id) {
            this.compteStructureService.deleteCompteStructure(this.id_structure_connect, compteStructure.compte.id).subscribe(
              (res: HttpResponse<ICompteStructure>) => {
                console.log('   HttpResponse ::::', res);
                this.onSaveSuccess();
              },
              (res: HttpErrorResponse) => {
                console.log('   HttpErrorResponse ::::', res);
              }
            );
          }
        }
      }
      // this.jhiAlertService.info('Mis à jour effectués ! ', null, null);
    }
  }

  deleteCompteStructure(compteStructure: ICompteStructure): void {
    this.ngbModalRef = this.modalService.open(CompteAssureurDeleteDialogComponent as Component, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });
    this.ngbModalRef.componentInstance.compteStructure = compteStructure;
    this.ngbModalRef.result.then();

    this.ngbModalRef;
  }
  ngOnDestroy(): void {
    // this.eventManager.destroy(this.eventSubscriber);
    console.log('  ngOnDestroy() ----');
  }

  protected onError(errorMessage: string): void {
    // this.jhiAlertService.error(errorMessage, null, null);

    console.log('  errorMessage ----', errorMessage);
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.previousState();
  }
}

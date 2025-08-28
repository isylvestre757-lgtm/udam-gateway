import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CompteService } from '../compte/compte.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { IRegimeTypePlanComptable } from './regime-type-plan-comptable.model';
import { ICompte } from '../compte/model/compte.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { AssureurService } from '../assureur/service/assureur.service';
import { CompteRegimeService } from '../compte-regime/compte-regime.service';
import { CompteRegime, ICompteRegime } from '../compte-regime/compte-regime.model';
import { Subject } from 'rxjs/internal/Subject';
import { combineLatest } from 'rxjs';

@Component({
  selector: 'jhi-regime-type-plan-comptable-detail',
  templateUrl: './regime-type-plan-comptable-detail.component.html',
})
export class RegimeTypePlanComptableDetailComponent implements OnInit {
  regimeTypePlanComptable?: IRegimeTypePlanComptable;
  comptesTPCRegime?: ICompte[];
  comptesSelected?: ICompte[];
  id_type_structure_connect?: number;
  id_structure_connect?: number;
  isSaving?: boolean;
  typeStructures?: ITypeStructure[];
  nbreCheck = 0;
  allIsChecked?: boolean;
  typeMessage?: string;
  _success = new Subject<string>();
  page?: number;
  predicate!: string;
  ascending!: boolean;

  constructor(
    protected activatedRoute: ActivatedRoute,
    protected compteService: CompteService,
    // protected jhiAlertService: JhiAlertService,
    protected compteRegimeService: CompteRegimeService,
    protected assureurService: AssureurService,
    private stateStorageService: StateStorageService
  ) {}

  ngOnInit(): void {
    this.allIsChecked = false;
    this.nbreCheck = 0;
    this.isSaving = true;

    this.id_type_structure_connect = this.stateStorageService.getUserInfos().idTypeStructure; // L'Id du régime
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // L'Id Structure du régime
    this.comptesSelected = [];

    this.activatedRoute.data.subscribe(
      ({ regimeTypePlanComptable }) => {
        this.regimeTypePlanComptable = regimeTypePlanComptable;

        this.assureurService
          .queryTypeStructure({ structureId: this.id_structure_connect })
          .subscribe((res: HttpResponse<ITypeStructure[]>) => {
            this.typeStructures = res.body ?? undefined;
            //    this.typeStructures= this.typeStructures.filter(item => item.code ==='MUTUELLE');
            if (this.regimeTypePlanComptable?.typePlanComptable?.id) {
              this.compteService.comptesByCategorie(this.regimeTypePlanComptable.typePlanComptable.id, 'ADMIN').subscribe(
                (resCompte: HttpResponse<ICompte[]>) => {
                  const lisComptes = resCompte.body;
                  this.comptesTPCRegime = [];
                  this.nbreCheck = 0;
                  if (this.typeStructures && this.typeStructures.length > 0 && this.typeStructures[0].id) {
                    this.compteRegimeService.findByTypeStructure(this.typeStructures[0].id).subscribe(
                      (respons: HttpResponse<ICompteRegime[]>) => {
                        if (lisComptes) {
                          for (const cpt of lisComptes) {
                            cpt.isChecked = false;
                            if (respons.body) {
                              for (const cptReg of respons.body) {
                                if (this.nbreCheck !== undefined && cptReg.compte !== undefined && cptReg.compte.id === cpt.id) {
                                  cpt.isChecked = true;
                                  this.nbreCheck++;
                                  break;
                                }
                              }
                              if (this.comptesTPCRegime) {
                                this.comptesTPCRegime.push(cpt);
                              }
                            }
                          }
                        }
                      } // ,(respons: HttpErrorResponse) => {}
                    );
                  }
                },
                (resCompte: HttpErrorResponse) => this.onError(resCompte.message)
              );
            }
          });
      } // ,(res: HttpErrorResponse) => {}
    );
  }

  previousState(): void {
    window.history.back();
  }

  add(compteRegime: ICompte): void {
    this.isSaving = false;
    this.comptesSelected = [];
    if (compteRegime.isChecked) {
      this.comptesSelected.push(compteRegime);
      this.nbreCheck++;
    } else {
      this.comptesSelected = this.comptesSelected.filter(item => item !== compteRegime);
      this.nbreCheck--;
    }
  }

  addAll(): void {
    this.comptesSelected = [];
    // console.log(' ::::::::::::::::::::::  this.allIsChecked ::::::::::::::', this.comptesTPCRegime);
    if (this.comptesTPCRegime !== undefined) {
      if (this.allIsChecked === true) {
        for (const cptReg of this.comptesTPCRegime) {
          cptReg.isChecked = true;
          this.comptesSelected.push(cptReg);
        }
        this.isSaving = false;
      } else {
        this.isSaving = true;
        for (const cptReg of this.comptesTPCRegime) {
          cptReg.isChecked = false;
        }
      }
    }
  }

  save(): void {
    if (this.typeStructures !== undefined && this.comptesTPCRegime !== undefined) {
      console.log('===================', this.comptesTPCRegime);
      for (const cpt of this.comptesTPCRegime) {
        for (const typeStructure of this.typeStructures) {
          if (typeStructure.id) {
            const compteRegime = new CompteRegime();
            compteRegime.gestionnaireId = this.id_structure_connect;
            compteRegime.typeStructureId = typeStructure.id;
            compteRegime.compte = cpt;
            if (cpt.isChecked) {
              if (cpt.compteAffilie !== null) {
                console.log(' !!!!!!! ', cpt);
                let isPresent = false;
                for (const cmpt of this.comptesTPCRegime) {
                  if (cpt?.compteAffilie?.id === cmpt.id && cmpt.isChecked) {
                    this.compteRegimeService.create(compteRegime).subscribe(
                      (res: HttpResponse<ICompteRegime>) => {
                        console.log(' !!!!!!! ', res);
                      },
                      (res: HttpErrorResponse) => {
                        console.log(' !!!!!!! ', res);
                      }
                    );
                    isPresent = true;
                    break;
                  }
                }

                if (!isPresent) {
                  console.log('   COMPTE AFFILIE ::::', cpt.compteAffilie);
                  // this.jhiAlertService.warning("Veuillez d'abord activé le compte affilié : " + cpt.compteAffilie.numero, null, null);
                }
              } else {
                this.compteRegimeService.create(compteRegime).subscribe(
                  (res: HttpResponse<ICompteRegime>) => {
                    console.log(' !!!!!!! ', res);
                  },
                  (res: HttpErrorResponse) => {
                    console.log(' !!!!!!! ', res);
                  }
                );
              }
            } else {
              if (
                this.id_type_structure_connect !== undefined &&
                this.id_structure_connect !== undefined &&
                compteRegime.compte.id !== undefined
              ) {
                this.compteRegimeService.deleteCompteRegime(typeStructure.id, this.id_structure_connect, compteRegime.compte.id).subscribe(
                  (res: HttpResponse<ICompteRegime>) => {
                    this.afficheMessage('Mises à jour effectuées !', 'success');
                    console.log(' !!!!!!! ', res);
                  },
                  (res: HttpErrorResponse) => {
                    console.log(' !!!!!!! ', res);
                  }
                );
              }
            }
          }
        }
      }

      // this.jhiAlertService.info('Mises à jour effectuées ! ', null, null);
    }
  }

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  protected onError(errorMessage: string): void {
    console.log(' ::::::::::::::::::::::  errorMessage ::::::::::::::', errorMessage);
    // this.jhiAlertService.error(errorMessage, null, null);
  }

  protected handleNavigation(): void {
    combineLatest([this.activatedRoute.data, this.activatedRoute.queryParamMap]).subscribe(([data, params]) => {
      const page = params.get('page');
      const pageNumber = page !== null ? +page : 1;
      const sort = (params.get('sort') ?? data['defaultSort']).split(',');
      const predicate = sort[0];
      const ascending = sort[1] === 'asc';
      if (pageNumber !== this.page || predicate !== this.predicate || ascending !== this.ascending) {
        this.predicate = predicate;
        this.ascending = ascending;
        //  this.loadPage(pageNumber, true);
      }
    });
  }
}

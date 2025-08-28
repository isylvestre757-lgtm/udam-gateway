import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, Subject } from 'rxjs';
import { NgbAlert, NgbModal, NgbModalRef, NgbNavChangeEvent } from '@ng-bootstrap/ng-bootstrap';

import { Adhesion, IAdhesion } from '../adhesion.model';

import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { AdhesionService } from '../service/adhesion.service';
import { AdhesionDeleteDialogComponent } from '../delete/adhesion-delete-dialog.component';
import { StateStorageService } from 'app/core/auth/state-storage.service';

import { IGroupe } from 'app/entities/groupe/groupe.model';
import { ITypeGroupe } from 'app/entities/type-groupe/type-groupe.model';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { debounceTime } from 'rxjs/operators';
import { PaiementDroitAdhesionComponent } from 'app/entities/adhesion/popup/paiement-droit-adhesion';
import Swal from 'sweetalert2';
import { PaiementAvanceCotisationComponent } from 'app/entities/adhesion/popup/paiement-avance-cotisation';
import { CotisationService } from 'app/entities/cotisation/service/cotisation.service';
import * as dayjs from 'dayjs';
import { IUserInfos } from 'app/shared/model/userInfos';
import { ICotisation } from 'app/entities/cotisation/cotisation.model';
import { DatePipe } from '@angular/common';
import { ImportAdherentComponent } from '../popup/import-adherent';
import { BeneficiaireUpdateBenefComponent } from 'app/entities/beneficiaire/popup/beneficiaire-update.component';
import { Beneficiaire, IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import { BeneficiaireService } from 'app/entities/beneficiaire/service/beneficiaire.service';
import { AssureurService } from 'app/entities/assureur/assureur.service';
import { IStructure } from 'app/shared/model/structure.model';
import { ImportCECComponent } from '../popup/import_cec';

@Component({
  selector: 'jhi-adhesion',
  templateUrl: './adhesion.component.html',
})
export class AdhesionComponent implements OnInit {
  adhesions?: IAdhesion[];
  listAdhesionsFamille?: IAdhesion[];
  listAdhesionGroupe?: IAdhesion[];
  adhesionsGroupe?: IAdhesion;

  estPaye?: boolean | null;
  today = dayjs();
  showImportCEC?: boolean = false;

  // famille
  isLoading = false;
  isSaving = false;
  totalItems = 0;
  totalItemsFamille = 0;
  totalItemsGroupe = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  pageFamille?: number;
  pageGroupe?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  ngbPaginationPageFamille = 1;
  ngbPaginationPageGroupe = 1;

  // Groupe
  isLoading1 = false;
  totalItems1 = 0;
  itemsPerPage1 = ITEMS_PER_PAGE;
  page1?: number;
  predicate1!: string;
  ascending1!: boolean;
  ngbPaginationPage1 = 1;

  // Village
  isLoading2 = false;
  totalItems2 = 0;
  itemsPerPage2 = ITEMS_PER_PAGE;
  page2?: number;
  predicate2!: string;
  ascending2!: boolean;
  ngbPaginationPage2 = 1;

  listCotVal?: ICotisation[] | null;

  adhesionCotises?: IAdhesion[] | null;

  id_structure_connect?: number;

  // Initialisation des pages

  previousPage: any;
  previousPage1: any;
  previousPage2: any;

  reverse: any;
  reverse1: any;
  reverse2: any;

  routeData: any;
  beneficiaire?: IBeneficiaire;
  departement?: any;

  //  Variables pour les messages d'erreurs
  modalRef?: NgbModalRef;

  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  // Declaration des variables

  groupe?: IGroupe | null;

  typeGroupes?: ITypeGroupe[];
  typeGroupe?: ITypeGroupe;

  Operation?: string;

  typeBeneficiaires?: ITypeBeneficiaire[];
  typeBeneficiaire?: ITypeBeneficiaire;

  droitAdhesion?: number;
  fromDate: Date = new Date();
  //selection checked

  allItemsSelected = false;

  // initialisation des champs pour les recherches
  description?: string | null;

  denomination?: string;
  dateAdhesion?: string;
  motCles?: string;

  currentStructure?: IUserInfos;
  codeStructure?: string = '';

  constructor(
    private stateStorageService: StateStorageService,
    protected adhesionService: AdhesionService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected modalService: NgbModal,
    private datePipe: DatePipe,
    protected cotisationService: CotisationService,
    protected beneficiaireService: BeneficiaireService,
    protected assureurService: AssureurService
  ) {
    this.itemsPerPage = ITEMS_PER_PAGE;
    this.itemsPerPage1 = ITEMS_PER_PAGE;
    this.itemsPerPage2 = ITEMS_PER_PAGE;

    this.routeData = this.activatedRoute.data.subscribe(data => {
      if (data.pagingParams) {
        this.reverse = data.pagingParams.ascending;
        this.predicate = data.pagingParams.predicate;
      }
    });

    this.currentStructure = this.stateStorageService.getUserInfos();
  }

  add(event: any, adhesion: IAdhesion): void {
    if (this.listAdhesionsFamille) {
      console.log('adhesion', adhesion);
      this.adhesionsGroupe = adhesion;
      //this.decocheTout();
      adhesion.isChecked = event.target.checked;
      if (event.target.checked) {
        for (let index = 0; index < this.listAdhesionsFamille.length; index++) {
          if (this.listAdhesionsFamille[index].id !== adhesion.id) {
            this.listAdhesionsFamille[index].isChecked = false;
          }
        }
      }
    }
  }

  decocheTout(): void {
    if (this.listAdhesionsFamille) {
      for (let index = 0; index < this.listAdhesionsFamille.length; index++) {
        this.listAdhesionsFamille[index].isChecked = false;
      }

      /* for (let i = 0; i < this.adhesions.length; i++) {
        this.adhesions[i].isChecked = false;
      } */
    }

    if (this.listAdhesionGroupe) {
      for (let index = 0; index < this.listAdhesionGroupe.length; index++) {
        this.listAdhesionGroupe[index].isChecked = false;
      }

      /* for (let i = 0; i < this.adhesions.length; i++) {
        this.adhesions[i].isChecked = false;
      } */
    }
  }
  // Cette fonction permet d'effectuer le paiement d'adhesion groupé groupée
  paiementAdhesionGroup(): any {
    console.log('this.adhesionsGroupe', this.adhesionsGroupe?.nbrMembre, this.adhesionsGroupe?.nbrMembreInsert);
    if (this.adhesionsGroupe === undefined || this.adhesionsGroupe?.isChecked === false) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'Vous devez dabord choisir un groupe!',
      });
      return;
    }
    if (
      this.adhesionsGroupe.nbrMembreInsert !== undefined &&
      this.adhesionsGroupe.nbrMembreInsert !== null &&
      this.adhesionsGroupe.nbrMembre !== undefined &&
      this.adhesionsGroupe.nbrMembre !== null &&
      this.adhesionsGroupe.nbrMembreInsert < this.adhesionsGroupe.nbrMembre
    ) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'Vous devez dabord renseigner tous les bénéficiaires!',
      });
      return;
    }
    if (this.adhesionsGroupe.estPaye === true) {
      Swal.fire('Erreur', `Le groupe  ${this.adhesionsGroupe?.denomination ?? ''} a dèjà payé ses frais d adhésion.`, 'warning');

      return;
    }

    this.isSaving = true;
    this.modalRef = this.modalService.open(PaiementDroitAdhesionComponent, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });

    const contentComponentInstance = this.modalRef.componentInstance;
    contentComponentInstance.adhesionsGroupe = this.adhesionsGroupe;

    this.modalRef.componentInstance.clickevent.subscribe((emit: string) => {
      this.isSaving = false;
      if (emit === 'success ajout') {
        if (this.adhesions !== undefined) {
          for (let i = 0; i < this.adhesions.length; i++) {
            if (this.adhesions[i].id === this.modalRef?.componentInstance.adhesion.id) {
              this.adhesions[i] = this.modalRef?.componentInstance.adhesion;
              break;
            }
          }
        }
        Swal.fire('Succès', "Paiement droits d'adhésion effectué avec succès", 'success').then(() => {
          this.loadPage();
        });
      } else if (emit === 'echec ajout') {
        Swal.fire('Erreur.', 'Echec paiement des droits dadhésion.', 'error').then(() => {
          this.loadPage();
        });
      } else if (emit === 'journal introuvable') {
        Swal.fire('Erreur.', 'Journal Comptable Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      } else if (emit === 'nature operation introuvable') {
        Swal.fire('Erreur.', 'Nature Opération Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      } else if (emit === 'type plan comptable introuvable') {
        Swal.fire('Erreur.', 'Type Plan Comptable Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      } else if (emit === 'compte introuvable') {
        Swal.fire('Erreur.', 'Compte Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      } else if (emit === 'banque introuvable') {
        Swal.fire('Erreur.', 'Banque Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      } else if (emit === 'caisse introuvable') {
        Swal.fire('Erreur.', 'Caisse Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      } else if (emit === 'journal caisse introuvable') {
        Swal.fire('Erreur.', 'Journal Caisse Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      } else if (emit === 'journal banque introuvable') {
        Swal.fire('Erreur.', 'Journal Banque Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      }
    });
    return this.modalRef;
  }

  payerCotisation(): any {
    const dateFormat = 'yyyy-MM-dd';
    const now = this.datePipe.transform(new Date(), dateFormat);
    let page;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.cotisationService
      .getCotisationValid({
        structureId: this.stateStorageService.getUserInfos().idStructure,
        today: now,
        adhesionId: this.adhesionsGroupe?.id,
        page: pageToLoad - 1,
        size: this.itemsPerPage2,
        sort: this.sort(),
      })
      .subscribe((res: HttpResponse<ICotisation[]>) => {
        if (res) {
          this.listCotVal = res.body;
          //  console.log("this.listCotVal111",this.listCotVal)
        }
        console.log('this.listCotVal', this.listCotVal);
        if (this.listCotVal?.length !== undefined && this.listCotVal?.length > 0) {
          Swal.fire('Erreur', `Le groupe  ${this.adhesionsGroupe?.denomination ?? ''} a dèjà payé ses cotisations.`, 'warning');
          this.modalRef?.close();
          return;
        }
      });

    //console.log('cotEV',this.cotEstValid);
    if (this.adhesionsGroupe === undefined || this.adhesionsGroupe?.isChecked === false) {
      Swal.fire('Erreur.', 'Vous devez choisir un groupe', 'error');
      this.decocheTout();
      return;
    }

    /*  if (this.adhesionsGroupe.cotisation?.estPaye === true) {
      Swal.fire('Erreur', `Le groupe  ${this.adhesionsGroupe?.denomination ?? ''} a dèjà payé ses cotisations.`, 'warning');

      return;
    }*/
    if (this.adhesionsGroupe.estPaye === false) {
      Swal.fire('Erreur', `Le groupe  ${this.adhesionsGroupe?.denomination ?? ''} n a pas payé ses droits d'adhesions.`, 'warning');
      return;
    }
    this.isSaving = true;
    this.modalRef = this.modalService.open(PaiementAvanceCotisationComponent, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });

    const contentComponentInstance = this.modalRef.componentInstance;
    contentComponentInstance.adhesionsGroupe = this.adhesionsGroupe;

    this.modalRef.componentInstance.clickevent.subscribe((emit: string) => {
      // Swal.fire({
      //   icon: 'success',
      //   title: 'Succes',
      //   text: 'Paiement cotisations effectué avec succès',
      // });
      this.isSaving = false;
      if (emit === 'success ajout') {
        this.loadPage();
        if (this.adhesions !== undefined) {
          for (let i = 0; i < this.adhesions.length; i++) {
            if (this.adhesions[i].id === this.modalRef?.componentInstance.adhesion.id) {
              this.adhesions[i] = this.modalRef?.componentInstance.adhesion;
              break;
            }
          }
        }
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Paiement cotisation effectué avec succès',
        }).then(() => {
          this.loadPage();
        });
      } else if (emit === 'echec ajout') {
        Swal.fire('Erreur.', 'Echec cotisation vérifier les données saisies.', 'error').then(() => {
          this.loadPage();
        });
      } else if (emit === 'journal introuvable') {
        Swal.fire('Erreur.', 'Journal Comptable Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      } else if (emit === 'nature operation introuvable') {
        Swal.fire('Erreur.', 'Nature Opération Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      } else if (emit === 'type plan comptable introuvable') {
        Swal.fire('Erreur.', 'Type Plan Comptable Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      } else if (emit === 'compte introuvable') {
        Swal.fire('Erreur.', 'Compte Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      } else if (emit === 'banque introuvable') {
        Swal.fire('Erreur.', 'Banque Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      } else if (emit === 'caisse introuvable') {
        Swal.fire('Erreur.', 'Caisse Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      } else if (emit === 'journal caisse introuvable') {
        Swal.fire('Erreur.', 'Journal Caisse Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      } else if (emit === 'journal banque introuvable') {
        Swal.fire('Erreur.', 'Journal Banque Introuvable', 'error').then(() => {
          this.loadPage();
        });
        this.decocheTout();
      }
    });
    return this.modalRef;
  }

  // Methode pour renouveler les cotisations

  paiementCotisationGroupee(): any {
    if (this.adhesionsGroupe === undefined || this.adhesionsGroupe?.isChecked === false) {
      Swal.fire('Erreur.', 'Vous devez choisir un groupe', 'error');
      this.decocheTout();
      return;
    }

    const dateFormat = 'yyyy-MM-dd';
    const now = this.datePipe.transform(new Date(), dateFormat);

    // const pageToLoad: number = 0 ?? this.page ?? 1;
    const pageToLoad: number = this.page != null ? this.page : 1;

    this.cotisationService
      .getCotisationValid({
        structureId: this.stateStorageService.getUserInfos().idStructure,
        today: now,
        adhesionId: this.adhesionsGroupe?.id,
        page: pageToLoad - 1,
        size: this.itemsPerPage2,
        sort: this.sort(),
      })
      .subscribe((res: HttpResponse<ICotisation[]>) => {
        if (res) {
          this.listCotVal = res.body;
          console.log('list', this.listCotVal);

          if (this.listCotVal?.length !== undefined && this.listCotVal?.length <= 0) {
            Swal.fire('Erreur.', "Vous devez d'abord payer les frais de cotisation", 'error');
            this.modalRef?.close();
            this.decocheTout();
            return;
          }
        }
      });

    const structureId: number | undefined = this.stateStorageService.getUserInfos().idStructure;
    this.isSaving = true;
    this.modalRef = this.modalService.open(PaiementAvanceCotisationComponent, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });

    const contentComponentInstance = this.modalRef.componentInstance;
    contentComponentInstance.adhesionsGroupe = this.adhesionsGroupe;

    this.modalRef.componentInstance.clickevent.subscribe((emit: string) => {
      this.isSaving = false;
      if (emit === 'success ajout') {
        /* if (this.adhesions !== undefined) {
          for (let i = 0; i < this.adhesions.length; i++) {
            if (this.adhesions[i].id === this.modalRef?.componentInstance.adhesion.id) {
              this.adhesions[i] = this.modalRef?.componentInstance.adhesion;
              break;
            }
          }
        } */
        Swal.fire('Succès', 'Paiement cotisation effectué avec succès', 'success');
      } else if (emit === 'echec ajout') {
        Swal.fire('Erreur.', 'Echec cotisation vérifier les données saisies.', 'error');
      } else if (emit === 'journal introuvable') {
        Swal.fire('Erreur.', 'Journal Comptable Introuvable', 'error');
        this.decocheTout();
      } else if (emit === 'nature operation introuvable') {
        Swal.fire('Erreur.', 'Nature Opération Introuvable', 'error');
        this.decocheTout();
      } else if (emit === 'type plan comptable introuvable') {
        Swal.fire('Erreur.', 'Type Plan Comptable Introuvable', 'error');
        this.decocheTout();
      } else if (emit === 'compte introuvable') {
        Swal.fire('Erreur.', 'Compte Introuvable', 'error');
        this.decocheTout();
      } else if (emit === 'banque introuvable') {
        Swal.fire('Erreur.', 'Banque Introuvable', 'error');
        this.decocheTout();
      } else if (emit === 'caisse introuvable') {
        Swal.fire('Erreur.', 'Caisse Introuvable', 'error');
        this.decocheTout();
      } else if (emit === 'journal caisse introuvable') {
        Swal.fire('Erreur.', 'Journal Caisse Introuvable', 'error');
        this.decocheTout();
      } else if (emit === 'journal banque introuvable') {
        Swal.fire('Erreur.', 'Journal Banque Introuvable', 'error');
        this.decocheTout();
      }
    });
    return this.modalRef;
  }

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(5000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }

  loadPage(page?: number, dontNavigate?: boolean): void {
    // const pageToLoad: number = page ?? this.page ?? 1;
    this.loadFamille(page, dontNavigate);
    // this.loadGroupe(page, dontNavigate);
  }

  loadFamille(page?: number, dontNavigate?: boolean): void {
    const pageToLoad: number = page ?? this.page ?? 1;

    if (this.currentStructure?.codeTypeStructure !== 'SRMSD') {
      if (
        (this.denomination !== null && this.denomination !== undefined && this.denomination !== '') ||
        (this.dateAdhesion !== undefined && this.dateAdhesion !== null && this.dateAdhesion !== '')
      ) {
        this.adhesionService
          .querySearch(this.stateStorageService.getUserInfos().idStructure!, this.denomination!, this.dateAdhesion!, {
            page: pageToLoad - 1,
            size: this.itemsPerPage,
            sort: this.sort(),
          })
          .subscribe(
            (res: HttpResponse<IAdhesion[]>) => {
              this.isLoading = false;
              this.onSuccessFamille(res.body, res.headers, pageToLoad, !dontNavigate);
              console.log('theree', res.body);
            },
            () => {
              this.isLoading = false;
              this.onError();
            }
          );
      } else {
        const params = {
          page: pageToLoad - 1,
          size: this.itemsPerPage,
          sort: this.sort(),
          structureId: this.stateStorageService.getUserInfos().idStructure!,
        };

        this.adhesionService.queryFamilleBuStructId(params).subscribe(
          (res: HttpResponse<IAdhesion[]>) => {
            this.isLoading = false;
            this.onSuccessFamille(res.body, res.headers, pageToLoad, !dontNavigate);
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
        console.log('theree too why ');
      }

      const params = {
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
        structureId: this.stateStorageService.getUserInfos().idStructure!,
      };

      this.adhesionService.queryFamilleBuStructId(params).subscribe(
        (res: HttpResponse<IAdhesion[]>) => {
          this.isLoading = false;
          this.onSuccessFamille(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
    } else {
      if (
        (this.denomination !== null && this.denomination !== undefined && this.denomination !== '') ||
        (this.dateAdhesion !== undefined && this.dateAdhesion !== null && this.dateAdhesion !== '')
      ) {
        this.adhesionService
          .querySearchByRegion(
            this.stateStorageService.getUserInfos().idStructure!,
            this.denomination!,
            this.dateAdhesion!,
            this.stateStorageService.getUserInfos().idRegion!,
            {
              page: pageToLoad - 1,
              size: this.itemsPerPage,
              sort: this.sort(),
            }
          )
          .subscribe(
            (res: HttpResponse<IAdhesion[]>) => {
              this.isLoading = false;
              this.onSuccessFamille(res.body, res.headers, pageToLoad, !dontNavigate);
              console.log('theree', res.body);
            },
            () => {
              this.isLoading = false;
              this.onError();
            }
          );
      } else {
        const params = {
          page: pageToLoad - 1,
          size: this.itemsPerPage,
          sort: this.sort(),
          structureId: this.stateStorageService.getUserInfos().idStructure!,
          idRegion: this.stateStorageService.getUserInfos().idRegion!,
        };

        this.adhesionService.getByRegion(params).subscribe(
          (res: HttpResponse<IAdhesion[]>) => {
            this.isLoading = false;
            this.onSuccessFamille(res.body, res.headers, pageToLoad, !dontNavigate);
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
        console.log('theree too why ');
      }
    }
  }

  loadGroupe(page?: number, dontNavigate?: boolean): void {
    const pageToLoad: number = page ?? this.page ?? 1;

    const params = {
      page: pageToLoad - 1,
      size: this.itemsPerPage,
      sort: this.sort(),
      structureId: this.stateStorageService.getUserInfos().idStructure!,
    };

    this.adhesionService.queryGroupeByStructId(params).subscribe(
      (res: HttpResponse<IAdhesion[]>) => {
        this.isLoading = false;
        this.onSuccessGroupe(res.body, res.headers, pageToLoad, !dontNavigate);
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  effacerRecherche(): void {
    this.denomination = '';
    this.dateAdhesion = '';
    this.adhesions = [];
    this.listAdhesionsFamille = [];
    //this.loadPage();
  }

  loadPageGroupe(page1?: number, dontNavigate?: boolean): void {
    //this.periodiciteByAdhesion();
    this.isLoading1 = true;
    const pageToLoad: number = page1 ?? this.page1 ?? 1;

    this.adhesionService
      .queryGroupe({
        page: pageToLoad - 1,
        size: this.itemsPerPage1,
        sort: this.sort(),

        // ID Structure à afficher
      })
      .subscribe(
        (res: HttpResponse<IAdhesion[]>) => {
          this.isLoading = false;
          this.onSuccess1(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError1();
        }
      );
  }
  loadPageVillage(page2?: number, dontNavigate?: boolean): void {
    // this.periodiciteByAdhesion();
    this.isLoading2 = true;
    const pageToLoad: number = page2 ?? this.page2 ?? 1;

    this.adhesionService
      .queryVillage({
        page2: pageToLoad - 1,
        size: this.itemsPerPage2,
        sort: this.sort(),
        structureId: this.stateStorageService.getUserInfos().idStructure,

        id_structure_connect: this.stateStorageService.getUserInfos().idStructure,
        // ID Structure à afficher
      })
      .subscribe(
        (res: HttpResponse<IAdhesion[]>) => {
          this.isLoading2 = false;
          this.onSuccess2(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading2 = false;
          this.onError2();
        }
      );
  }

  recherche(): void {
    this.loadFamille();
  }

  rechercheGR(): void {
    this.loadFamille();
  }

  refresh(): void {
    this.denomination = '';
  }
  isDateStringBeforeToday(dateString: string): boolean {
    // Obtenir la date actuelle
    const currentDate = new Date();

    // Convertir la date actuelle en une chaîne de caractères avec le même format que dateString
    const currentDateString = currentDate.toISOString().split('T')[0]; // Format 'YYYY-MM-DD'

    // Comparer les deux dates
    return dateString < currentDateString;
  }

  ngOnInit(): void {
    this.denomination = '';
    this.dateAdhesion = '';
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher
    console.log(this.stateStorageService.getUserInfos().codeRoleMetier);
    this.codeStructure = this.stateStorageService.getUserInfos().codeStructure;
    if (this.stateStorageService.getUserInfos().codeRoleMetier === 'ASSUREURCSU') {
      this.showImportCEC = true;
    }
    this.decocheTout();
    // this.periodiciteByAdhesion();
    this.handleNavigation();
    this.getDepartement();
  }

  trackId(index: number, item: IAdhesion): number {
    return item.id!;
  }

  delete(adhesion: IAdhesion): void {
    const modalRef = this.modalService.open(AdhesionDeleteDialogComponent, { size: 'lg', backdrop: 'static', centered: true });
    modalRef.componentInstance.adhesion = adhesion;
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadPage();
      }
    });
  }
  deleteGroupe(adhesion: IAdhesion): void {
    const modalRef = this.modalService.open(AdhesionDeleteDialogComponent, { size: 'lg', backdrop: 'static', centered: true });
    modalRef.componentInstance.adhesion = adhesion;
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadPageGroupe();
      }
    });
  }
  deleteVillage(adhesion: IAdhesion): void {
    const modalRef = this.modalService.open(AdhesionDeleteDialogComponent, { size: 'lg', backdrop: 'static', centered: true });
    modalRef.componentInstance.adhesion = adhesion;
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadPageVillage();
      }
    });
  }

  importAdherents(): NgbModalRef {
    this.modalRef = this.modalService.open(ImportAdherentComponent, {
      size: 'lg',
      animation: true,
      scrollable: true,
      centered: true,
    });

    const contentComponentInstance = this.modalRef.componentInstance;
    //contentComponentInstance.adhesionsGroupe = this.adhesionsGroupe;

    this.modalRef.componentInstance.clickevent.subscribe((emit: string) => {
      this.isSaving = false;
      if (emit === 'Succès') {
        this.loadPage();
      }
    });
    return this.modalRef;
  }
  /*

SynchroniserCEC(): any {
  Swal.fire({
    title: 'Confirmation',
    text: 'Voulez-vous vraiment synchroniser les données CEC ?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Oui, synchroniser',
    cancelButtonText: 'Annuler'
  }).then((result) => {
    if (result.isConfirmed) {
      this.adhesionService.fetchFromDGAS().subscribe((res: HttpResponse<any>) => {
        if (res.body) {
          // Traitement...
          Swal.fire('Succès', 'Synchronisation terminée.', 'success');
        }
      });
    }
  });
}
 */

  SynchroniserCEC(): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous vraiment synchroniser les données CEC ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, synchroniser',
      cancelButtonText: 'Annuler',
    }).then(result => {
      if (result.isConfirmed) {
        // 🔁 Affiche un loader pendant la synchronisation
        Swal.fire({
          title: 'Synchronisation en cours...',
          html: 'Veuillez patienter...',
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading(); // ⏳ affiche spinner intégré
          },
        });

        // Appel à ton service
        this.adhesionService.fetchFromDGAS().subscribe({
          next: (res: HttpResponse<any>) => {
            Swal.close(); // ❌ Ferme le loader

            if (res.body) {
              Swal.fire('Succès', 'Synchronisation terminée.', 'success');
            } else {
              Swal.fire('Info', 'Aucune donnée reçue.', 'info');
            }
          },
        });
      }
    });
  }

  importCEC(): NgbModalRef {
    this.modalRef = this.modalService.open(ImportCECComponent, {
      size: 'lg',
      animation: true,
      scrollable: true,
      centered: true,
    });

    const contentComponentInstance = this.modalRef.componentInstance;
    //contentComponentInstance.adhesionsGroupe = this.adhesionsGroupe;

    this.modalRef.componentInstance.clickevent.subscribe((emit: string) => {
      this.isSaving = false;
      if (emit === 'Succès') {
        this.loadPage();
      }
    });
    return this.modalRef;
  }

  beforeChange($event: NgbNavChangeEvent): void {
    if ($event.nextId === 'famille') {
      this.loadPage(this.page, true);
    }
    if ($event.nextId === 'groupe') {
      this.loadPageGroupe(this.page1, true);
    }
    if ($event.nextId === 'village') {
      this.loadPageVillage(this.page2, true);
    }
  }

  nombreJoursEntreDeuxDates(dateDebut: string, dateFin: string): number {
    const dateDebutObj = new Date(dateDebut);
    const dateFinObj = new Date(dateFin);

    // Convertir les dates en millisecondes
    const diffEnMillisecondes = dateFinObj.getTime() - dateDebutObj.getTime();

    // Convertir les millisecondes en jours
    const diffEnJours = diffEnMillisecondes / (1000 * 60 * 60 * 24);

    // Retourner le nombre de jours arrondi
    return Math.round(diffEnJours);
  }

  getDepartement(): void {
    this.assureurService.findStructure(this.id_structure_connect!).subscribe((res: HttpResponse<IStructure>) => {
      if (res.body) {
        this.departement = res.body.departement;
      }
    });
  }

  AjoutBeneficiaire(adhesion: Adhesion): any {
    this.isSaving = true;
    this.beneficiaireService.querySearchByAdhesion(this.stateStorageService.getUserInfos().idStructure!, adhesion.id!).subscribe(res => {
      if (res.body) {
        this.beneficiaire = res.body;
        if (this.beneficiaire?.adhesion !== null) {
          this.modalRef = this.modalService.open(BeneficiaireUpdateBenefComponent, {
            size: 'xl',
            backdrop: 'static',
            centered: true,
          });

          const contentComponentInstance = this.modalRef.componentInstance;
          contentComponentInstance.beneficiaire = this.beneficiaire;
          contentComponentInstance.departement = this.departement;

          this.modalRef.componentInstance.clickevent.subscribe((emit: string) => {
            this.isSaving = false;
            if (emit === 'success ajout') {
              Swal.fire('Succès', 'Bénéficiaire ajouté avec succès', 'success').then(() => {
                this.loadPage();
              });
            }
            this.decocheTout();
          });
        }
      } else {
        Swal.fire('Erreur', ["L'adhesion ", adhesion.denomination, " n'a pas d'adherent! "].join(''), 'error');
      }
    });
  }

  protected sort(): string[] {
    const result = [this.predicate + ',' + (this.ascending ? 'asc' : 'desc')];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }

  protected sortGroupe(): string[] {
    const result = [this.predicate1 + ',' + (this.ascending1 ? 'asc' : 'desc')];
    if (this.predicate1 !== 'id') {
      result.push('id');
    }
    return result;
  }

  protected sortVillage(): string[] {
    const result = [this.predicate2 + ',' + (this.ascending2 ? 'asc' : 'desc')];
    if (this.predicate2 !== 'id') {
      result.push('id');
    }
    return result;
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
        // this.loadPage(pageNumber, true);
      }
    });
  }

  protected handleNavigationGroupe(): void {
    combineLatest([this.activatedRoute.data, this.activatedRoute.queryParamMap]).subscribe(([data, params]) => {
      const page = params.get('page1');
      const pageNumber = page !== null ? +page : 1;
      const sort = (params.get('sort') ?? data['defaultSort']).split(',');
      const predicate = sort[0];
      const ascending = sort[1] === 'asc';
      if (pageNumber !== this.page1 || predicate !== this.predicate1 || ascending !== this.ascending1) {
        this.predicate1 = predicate;
        this.ascending1 = ascending;
        this.loadPageGroupe(pageNumber, true);
      }
    });
  }

  protected handleNavigationVillage(): void {
    combineLatest([this.activatedRoute.data, this.activatedRoute.queryParamMap]).subscribe(([data, params]) => {
      const page = params.get('page2');
      const pageNumber = page !== null ? +page : 1;
      const sort = (params.get('sort2') ?? data['defaultSort']).split(',');
      const predicate = sort[0];
      const ascending = sort[1] === 'asc';
      if (pageNumber !== this.page || predicate !== this.predicate2 || ascending !== this.ascending2) {
        this.predicate2 = predicate;
        this.ascending2 = ascending;
        this.loadPageVillage(pageNumber, true);
      }
    });
  }

  protected onSuccess(data: IAdhesion[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/adhesion'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.adhesions = data ?? [];
    console.log(' this.adhesions', this.adhesions);
    // Exemple d'utilisation

    this.ngbPaginationPage = this.page;
  }

  protected onSuccessFamille(data: IAdhesion[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItemsFamille = Number(headers.get('X-Total-Count'));
    this.pageFamille = page;

    this.listAdhesionsFamille = data ?? [];

    this.ngbPaginationPageFamille = this.pageFamille;
  }

  protected onSuccessGroupe(data: IAdhesion[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItemsGroupe = Number(headers.get('X-Total-Count'));
    this.pageGroupe = page;
    /* if (navigate) {
      this.router.navigate(['/adhesion'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    } */
    this.listAdhesionGroupe = data ?? [];
    //console.log(' this.adhesions', this.adhesions);
    // Exemple d'utilisation

    console.log('groupe', this.listAdhesionGroupe);

    this.ngbPaginationPageGroupe = this.pageGroupe;
  }

  protected onSuccess1(data: IAdhesion[] | null, headers: HttpHeaders, page1: number, navigate: boolean): void {
    this.totalItems1 = Number(headers.get('X-Total-Count'));
    this.page1 = page1;
    if (navigate) {
      this.router.navigate(['/adhesion'], {
        queryParams: {
          page: this.page1,
          size: this.itemsPerPage1,
          sort: this.predicate1 + ',' + (this.ascending1 ? 'asc' : 'desc'),
        },
      });
    }
    this.adhesions = data ?? [];
    this.ngbPaginationPage1 = this.page1;
  }
  protected onSuccess2(data: IAdhesion[] | null, headers: HttpHeaders, page2: number, navigate: boolean): void {
    this.totalItems2 = Number(headers.get('X-Total-Count'));
    this.page2 = page2;
    if (navigate) {
      this.router.navigate(['/adhesion'], {
        queryParams: {
          page: this.page2,
          size: this.itemsPerPage2,
          sort: this.predicate2 + ',' + (this.ascending2 ? 'asc' : 'desc'),
        },
      });
    }
    this.adhesions = data ?? [];
    this.ngbPaginationPage2 = this.page2;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
  protected onError1(): void {
    this.ngbPaginationPage1 = this.page1 ?? 1;
  }
  protected onError2(): void {
    this.ngbPaginationPage2 = this.page2 ?? 1;
  }
  protected onErrorMontantCotisation(msgErreur: string): void {
    if (msgErreur !== null) {
      Swal.fire(msgErreur, 'Erreur ', 'error');
    } else {
      Swal.fire(msgErreur, 'Erreur dans la récupération du montant à cotiser.', 'error');
    }
  }

  protected onErrorNbreCotisation(msgErreur: string): void {
    if (msgErreur !== null) {
      Swal.fire(msgErreur, 'Erreur ', 'error');
    } else {
      Swal.fire(msgErreur, 'Erreur dans la récupération du montant à cotiser.', 'error');
    }
  }
}

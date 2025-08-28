import { Component, Output, Input, EventEmitter } from '@angular/core';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { NgbActiveModal, NgbCalendar, NgbDateParserFormatter, NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, Validators } from '@angular/forms';
import { EventManager } from 'app/core/util/event-manager.service';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { INatureOperation } from 'app/entities/nature-operation/model/nature-operation.model';
import { ITypeMoyenPaiement } from 'app/entities/type-moyen-paiement/model/type-moyen-paiement.model';
import { ICaisse } from 'app/entities/caisse/model/caisse.model';
import { IJournal } from 'app/entities/journal/model/journal.model';
import { ICompteBancaire } from 'app/entities/compte-bancaire/model/compte-bancaire.model';
import { ICompte } from 'app/entities/compte/model/compte.model';
import * as dayjs from 'dayjs';
import { IOperation, Operation } from 'app/entities/operation/model/operation.model';
import { TypeMoyenPaiementService } from 'app/entities/type-moyen-paiement';
import { CompteService } from 'app/entities/compte/compte.service';
import { ActivatedRoute } from '@angular/router';
import { StateStorageService } from 'app/core/auth/state-storage.service';

import { CODE_NATURE_OPERATION_COTISATION } from 'app/app.constants';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { Cotisation, ICotisation } from 'app/entities/cotisation/cotisation.model';
import { ITypePiece } from 'app/entities/type-piece/type-piece.model';
import { CaisseOrBank, ICaisseOrBank } from 'app/shared/model/CaisseOrBank';
import { Adhesion, IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { TypePieceService } from 'app/entities/type-piece/service/type-piece.service';
import { CotisationService } from 'app/entities/cotisation/service/cotisation.service';
import { ICotisationOperation } from 'app/shared/model/cotisation-operation.model';
import { NatureOperationService } from 'app/entities/nature-operation/service/nature-operation.service';
import { CaisseService } from 'app/entities/caisse/service/caisse.service';
import { JournalService } from 'app/entities/journal/service/journal.service';
import { CompteBancaireService } from 'app/entities/compte-bancaire/service/compte-bancaire.service';
import { ExerciceService } from 'app/entities/exercice/exercice.service';
import { AdhesionService } from 'app/entities/adhesion/service/adhesion.service';
import { OperationService } from 'app/entities/operation';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';
import { NgbDateFRParserFormatter } from 'app/shared/date/dateformat';
import { IIntervalle } from 'app/entities/intervalle/intervalle.model';
import { IntervalleService } from 'app/entities/intervalle/service/intervalle.service';
import { ICotisationOperationRenouvellement } from 'app/shared/model/cotisation-operation-renouvellement.model';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { DatePipe } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  templateUrl: './paiement-avance-cotisation.html',
  providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }],
})
export class PaiementAvanceCotisationComponent {
  dateOperationDp: any;
  intervallesSharedCollection: IIntervalle[] = [];
  natureoperations?: INatureOperation[];
  natureoperationsFiltres?: INatureOperation[];
  caisses?: ICaisse[];
  caissesFiltresStruct?: ICaisse[];
  comptesbancaire?: ICompteBancaire[];
  comptesbancaireFiltresStruct?: ICompteBancaire[];
  typemoyenpaiements?: ITypeMoyenPaiement[];
  comptes?: ICompte[];
  comptesFiltresPrinc?: ICompte[];
  comptesFiltresSecond?: ICompte[];
  journals?: IJournal[];
  journalsFiltres?: IJournal[];
  typepieces?: ITypePiece[];
  dateHeureInsert?: string;
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  id_user_connect?: number;
  id_structure_connect?: number;
  id_operation?: number;
  dateOperation?: dayjs.Dayjs;
  dateAdhesion?: any;
  dateCotisation: any;
  libelleCotisation?: string | null;
  operation!: IOperation;
  listCotValActif?: ICotisation[] | null;
  natureOperation?: INatureOperation;

  //Montant de la cotisation configurée
  montantApayer: any;
  nbreMembre?: any;
  /*montantTrimestrielle1: any;
  montantTrimestrielle2: any;
  montantTrimestrielle3: any;
  montantTrimestrielle4: any;
  montantTrimestrielle5: any;
  montantTrimestrielle6: any;*/

  // Type Beneficiaires
  //typeBeneficiaires!: ITypeBeneficiaire[];
  typeBeneficiaire: any;

  caisseOrBanks?: ICaisseOrBank[];
  caisseOrBank?: ICaisseOrBank;

  banqueCaisse?: string;
  libelleOperation?: string;
  numeroPiece?: string;
  montant?: string;
  intervalles?: IIntervalle[];
  intervallestc?: IIntervalle[] | null;
  intervalle?: IIntervalle;

  typePiece?: ITypePiece;

  @Input() adhesionsGroupe?: IAdhesion;
  @Input() montantCotisation?: number;
  @Input() nbreJours: any;

  @Output() clickevent = new EventEmitter<string>();
  @Output() adhesionGroupe?: IAdhesion;
  @Output() msgErreur?: string;
  isSaving = false;
  itemsPerPage2 = ITEMS_PER_PAGE;
  //ngModel
  duree1?: number;
  duree?: IIntervalle;
  editForm = this.fb.group({
    dateCotisation: [null, [Validators.required]],
    duree: [null, [Validators.required]],
    dateOperation: [null, [Validators.required]],
    natureOperation: [],
    typeBeneficiaire: [],
    banqueCaisse: [],
    libelleOperation: [null, [Validators.required]],
    typePiece: [null, [Validators.required]],
    numeroPiece: [null, [Validators.required]],
    montant: [null, [Validators.required]],
    moyenPaiementId: [null, [Validators.required]],
    caisseOrBank: [],
  });

  file?: File;

  constructor(
    protected config: NgbDatepickerConfig,
    protected calendar: NgbCalendar,
    protected operationService: OperationService,
    protected natureOperationService: NatureOperationService,
    protected caisseService: CaisseService,
    protected typeMoyenPaiementService: TypeMoyenPaiementService,
    protected compteService: CompteService,
    protected activatedRoute: ActivatedRoute,
    private stateStorageService: StateStorageService,
    protected journalService: JournalService,
    protected typePieceService: TypePieceService,
    protected comptebancaireService: CompteBancaireService,
    protected exerciceService: ExerciceService,
    protected eventManager: EventManager,
    public activeModal: NgbActiveModal,
    private datePipe: DatePipe,
    protected fb: FormBuilder,
    protected cotisationService: CotisationService,
    protected adhesionService: AdhesionService,
    protected typeBeneficiaireService: TypeBeneficiaireService,
    protected intervalleService: IntervalleService
  ) {}

  ngOnInit(): void {
    const dateFormat = 'yyyy-MM-dd';
    const now = this.datePipe.transform(new Date(), dateFormat);

    let page;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.config.maxDate = {
      year: this.calendar.getToday().year,
      month: this.calendar.getToday().month,
      day: this.calendar.getToday().day,
    };
    this.typeBeneficiaire = this.adhesionsGroupe?.typeBeneficiaire?.libelle;
    if (this.adhesionsGroupe?.denomination !== null && this.adhesionsGroupe?.denomination !== undefined) {
      this.libelleCotisation = 'Paiement cotisation '.concat(this.adhesionsGroupe?.denomination);
    }
    //////////////////////////////////////////////////////////////////;

    this.cotisationService
      .getCotisationValidActif({
        structureId: this.stateStorageService.getUserInfos().idStructure,
        today: now,
        adhesionId: this.adhesionsGroupe?.id,
        page: pageToLoad - 1,
        size: this.itemsPerPage2,
        // sort: this.sort(),
      })
      .subscribe((res1: HttpResponse<ICotisation[]>) => {
        if (res1) {
          this.listCotValActif = res1.body;
        }

        if (this.listCotValActif!.length > 0) {
          this.nbreMembre = this.listCotValActif?.length;
        }
        if (this.listCotValActif!.length === 0) {
          this.nbreMembre = this.adhesionsGroupe?.nbrMembre;
        }

        //////////////////////////////////////////////////
        // this.dateAdhesion = this.adhesionsGroupe?.dateInsert;
        //this.nbreMembre = this.adhesionsGroupe?.nbrMembre;

        this.montantApayer = this.calculMntTotal();
        this.editForm.patchValue({ montant: this.montantApayer });
        this.isSaving = false;
        this.typePieceService.query().subscribe((res: HttpResponse<ITypePiece[]>) => {
          if (res.body !== null) {
            if (res.body !== undefined && res.body !== null) {
              this.typepieces = res.body;
            }
          }
        });
      });
    /* this.typeBeneficiaireService
      .queryTypeBeneficiaireByTypeStructure(this.stateStorageService.getUserInfos().idTypeStructure!)
      .pipe(map((response: HttpResponse<ITypeBeneficiaire[]>) => response.body))
      .subscribe(
        (res: ITypeBeneficiaire[] | null) => {
          this.typeBeneficiaires = res!;
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );*/
    this.caisseOrBank = new CaisseOrBank();
    this.id_user_connect = this.stateStorageService.getUserInfos().id;
    // ID User connecté
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    console.log('  this.id_structure_connect', this.id_structure_connect);

    // ID Structure du user connecté
    this.isSaving = false;
    this.operation = new Operation();
    this.natureoperations = [];
    this.caisses = [];
    this.comptes = [];
    this.journals = [];

    // récupération de la liste des caisses

    if (this.id_structure_connect) {
      this.caisseService.queryCaisseStructConnect(this.id_structure_connect).subscribe(
        (resCaisse: HttpResponse<ICaisse[]>) => {
          if (resCaisse.body) {
            this.caissesFiltresStruct = resCaisse.body;
          } else {
            this.clickevent.emit('caisse introuvable');
            this.activeModal.dismiss('Cross click');
          }

          if (this.caissesFiltresStruct && this.caissesFiltresStruct?.length === 0) {
            this.clickevent.emit('caisse introuvable');
            this.activeModal.dismiss('Cross click');
          }

          // Récupération de la liste des comptes bancaires
          this.comptebancaireService.getCompteBancaireByStructure(this.id_structure_connect!).subscribe(
            (resComptebancaire: HttpResponse<ICompteBancaire[]>) => {
              if (resComptebancaire.body !== null) {
                this.comptesbancaireFiltresStruct = resComptebancaire.body;
              } else {
                this.clickevent.emit('banque introuvable');
                this.activeModal.dismiss('Cross click');
              }

              if (this.comptesbancaireFiltresStruct && this.comptesbancaireFiltresStruct?.length === 0) {
                this.clickevent.emit('banque introuvable');
                this.activeModal.dismiss('Cross click');
              }

              // Récupération de la liste des journaux
              this.journalService.findAllByStructure(this.stateStorageService.getUserInfos().idStructure!).subscribe(
                (resJournal: HttpResponse<IJournal[]>) => {
                  if (resJournal.body !== null) {
                    this.journals = resJournal.body;
                  } else {
                    this.clickevent.emit('journal introuvable');
                    this.activeModal.dismiss('Cross click');
                  }

                  if (this.journals && this.journals?.length === 0) {
                    this.clickevent.emit('journal introuvable');
                    this.activeModal.dismiss('Cross click');
                  }
                  this.natureoperationsFiltres = [];
                  if (
                    this.stateStorageService?.getUserInfos()?.idTypeStructure !== undefined &&
                    this.stateStorageService.getUserInfos().idTypeStructure !== null
                  ) {
                    this.natureOperationService
                      .findByCode(CODE_NATURE_OPERATION_COTISATION, this.stateStorageService.getUserInfos().idTypeStructure ?? 0)
                      .subscribe(
                        (resNatureOperation: HttpResponse<INatureOperation>) => {
                          if (resNatureOperation.body !== null) {
                            this.natureOperation = resNatureOperation.body;
                          } else {
                            this.clickevent.emit('nature operation introuvable');
                            this.activeModal.dismiss('Cross click');
                          }

                          if (!this.natureOperation?.id) {
                            this.clickevent.emit('nature operation introuvable');
                            this.activeModal.dismiss('Cross click');
                          }
                          if (this.natureoperationsFiltres !== undefined && this.natureOperation !== undefined) {
                            this.natureoperationsFiltres.push(this.natureOperation);
                          }
                          if (this.natureOperation?.typePlanComptable?.id) {
                            this.compteService.queryCompteByTypePlanComptable(this.natureOperation?.typePlanComptable?.id).subscribe(
                              (res: HttpResponse<ICompte[]>) => {
                                if (res.body) {
                                  this.comptes = res.body;
                                } else {
                                  this.clickevent.emit('compte introuvable');
                                  this.activeModal.dismiss('Cross click');
                                }

                                if (this.comptes && this.comptes?.length === 0) {
                                  this.clickevent.emit('compte introuvable');
                                  this.activeModal.dismiss('Cross click');
                                }
                                this.getComptesByNatureOperation(this.natureOperation);
                              },
                              (resErreur1: HttpErrorResponse) => {
                                this.onError(resErreur1.message);
                                this.clickevent.emit('compte introuvable');
                                this.activeModal.dismiss('Cross click');
                              }
                            );
                          } else {
                            if (!this.natureOperation?.id) {
                              this.clickevent.emit('type plan comptable introuvable');
                              this.activeModal.dismiss('Cross click');
                            }
                          }
                        },
                        (resErreur5: HttpErrorResponse) => {
                          this.natureoperationsFiltres = [];
                          this.clickevent.emit('nature operation introuvable');
                          this.activeModal.dismiss('Cross click');
                          this.onError(resErreur5.message);
                        }
                      );
                  }
                },
                (resErreur4: HttpErrorResponse) => {
                  this.onError(resErreur4.message);
                  this.clickevent.emit('journal introuvable');
                  this.activeModal.dismiss('Cross click');
                }
              );
            },
            (resErreur3: HttpErrorResponse) => this.onError(resErreur3.message)
          );
        },
        (resErreur2: HttpErrorResponse) => this.onError(resErreur2.message)
      );
      this.loadIntervalletc();
    }

    // Vérification s'il s'agit d'un renouvellement ou pas
    /*  if (this.adhesionsGroupe?.cotisation?.nbreJours === 90) {
      this.duree1 = 1;
      this.calculMntTotal();
    }
    if (this.adhesionsGroupe?.cotisation?.nbreJours === 180) {
      this.duree1 = 2;
      this.calculMntTotal();
    }
    if (this.adhesionsGroupe?.cotisation?.nbreJours === 365) {
      this.duree1 = 3;
      this.calculMntTotal();
    }*/
  }

  loadIntervalletc(page?: number): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.intervalleService
      .querytc({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        structureId: this.id_structure_connect,
        // size: 5,
      })
      .subscribe(
        (res: HttpResponse<IIntervalle[]>) => {
          this.isLoading = false;
          if (res) {
            this.intervallestc = res.body;
            console.log('res', res);
          }
        },
        () => {
          this.isLoading = false;
        }
      );
  }

  // Calcul le montant de la cotisation en fonction de la durée
  /*calculMntTotal(): void {
    this.intervalleService.query().subscribe((res: HttpResponse<IIntervalle[]>) => {
      if (res.body !== null) {
        if (res.body !== undefined && res.body !== null) {
          this.intervalles = res.body;
          this.montantTrimestrielle1 = this.intervalles[0].prixUnitraire;
          this.montantTrimestrielle2 = this.intervalles[1].prixUnitraire;
          this.montantTrimestrielle3 = this.intervalles[2].prixUnitraire;
          this.montantTrimestrielle4 = this.intervalles[3].prixUnitraire;
          this.montantTrimestrielle5 = this.intervalles[4].prixUnitraire;
          this.montantTrimestrielle6 = this.intervalles[5].prixUnitraire;
          if (this.nbreMembre <= 10 && this.duree === 1) {
            this.montantApayer = this.nbreMembre * this.montantTrimestrielle1;
          }
          if (this.nbreMembre > 10 && this.duree === 1) {
            this.montantApayer = this.nbreMembre * this.montantTrimestrielle2;
          }
          if (this.nbreMembre <= 10 && this.duree === 2) {
            this.montantApayer = this.nbreMembre * this.montantTrimestrielle3;
          }
          if (this.nbreMembre > 10 && this.duree === 2) {
            this.montantApayer = this.nbreMembre * this.montantTrimestrielle4;
          }
          if (this.nbreMembre <= 10 && this.duree === 3) {
            this.montantApayer = this.nbreMembre * this.montantTrimestrielle5;
          }
          if (this.nbreMembre > 10 && this.duree === 3) {
            this.montantApayer = this.nbreMembre * this.montantTrimestrielle6;
          }
        }
      }
    });
  }*/

  // calcul montant by ndickou//////////////////////////////////////

  /*calculMntTotal(): void {
    console.log('dans calcul montant111', this.duree?.typeCotisation?.code);
    console.log('adhesionsGroupe', this.nbreMembre);
    console.log('structureId', this.id_structure_connect);
    console.log('typeCotisation', this.duree?.typeCotisation?.code);
    let page;
    const pageToLoad: number = page ?? this.page ?? 1;
    if (this.id_structure_connect && this.duree?.typeCotisation?.code) {
      this.intervalleService
        .queryListTC({
          page: pageToLoad - 1,
          size: this.itemsPerPage,
          structureId: this.id_structure_connect,
          typeCotisation: this.duree?.typeCotisation?.code,
          // size: 5,
        })
        .subscribe((res: HttpResponse<IIntervalle[]>) => {
          console.log('res.length', res.body?.length);
          if (res.body !== null) {
            this.intervalles = res.body;
            if (this.duree?.typeCotisation?.code === 'Annuelle') {
              console.log('Annuelle');
              if (this.adhesionsGroupe?.typeBeneficiaire?.estFe === true || this.adhesionsGroupe?.typeBeneficiaire?.estGratuit === true) {
                this.montantApayer = 0;
              } else {
                if (
                  this.adhesionsGroupe?.typeBeneficiaire?.montantCotisation !== undefined &&
                  this.adhesionsGroupe?.typeBeneficiaire?.montantCotisation !== null
                ) {
                  this.montantApayer = this.adhesionsGroupe?.typeBeneficiaire?.montantCotisation * this.nbreMembre;
                } else {
                  this.montantApayer = 0;
                }
              }
            } else if (this.duree?.typeCotisation?.code === 'Trimestrielle') {
              console.log('Trimestrielle');
              if (this.adhesionsGroupe?.typeBeneficiaire?.estFe === true || this.adhesionsGroupe?.typeBeneficiaire?.estGratuit === true) {
                this.montantApayer = 0;
              } else {
                for (let i = 0; i < this.intervalles?.length; i++) {
                  console.log('this.nbreMembre ', this.nbreMembre);
                  if (
                    this.nbreMembre >= Number(this.intervalles[i].nbrMembreMin) &&
                    this.nbreMembre <= Number(this.intervalles[i].nbrMembreMax) &&
                    this.nbreMembre < Number(this.intervalles[i + 1].nbrMembreMin)
                  ) {
                    console.log('dans le if');
                    this.montantApayer = this.nbreMembre * Number(this.intervalles[i].prixUnitraire);
                    console.log('  this.montantApayerInter', this.montantApayer);
                  } else if (
                    this.nbreMembre < Number(this.intervalles[i].nbrMembreMin) &&
                    this.nbreMembre < Number(this.intervalles[i + 1].nbrMembreMin)
                  ) {
                    console.log('dans le else if');
                    this.montantApayer = this.nbreMembre * Number(this.intervalles[i].prixUnitraire);
                    break;
                  } else if (
                    this.nbreMembre > Number(this.intervalles[i].nbrMembreMax) &&
                    this.nbreMembre >= Number(this.intervalles[i + 1].nbrMembreMin) &&
                    this.nbreMembre <= Number(this.intervalles[i + 1].nbrMembreMax)
                  ) {
                    console.log('dans le else if2');
                    this.montantApayer = this.nbreMembre * Number(this.intervalles[i + 1].prixUnitraire);
                    console.log('  this.montantApayer', this.montantApayer);
                  } else if (this.nbreMembre >= Number(this.intervalles[i + 1].nbrMembreMax)) {
                    console.log('dans le else if2');
                    this.montantApayer = this.nbreMembre * Number(this.intervalles[i + 1].prixUnitraire);
                    console.log('  this.montantApayer', this.montantApayer);
                  }
                }
              }
            } else if (this.duree?.typeCotisation?.code === 'Semestrielle') {
              console.log('Semestrielle');
              if (this.adhesionsGroupe?.typeBeneficiaire?.estFe === true || this.adhesionsGroupe?.typeBeneficiaire?.estGratuit === true) {
                this.montantApayer = 0;
              } else {
                for (let i = 0; i < this.intervalles?.length; i++) {
                  console.log('this.nbreMembre ', this.nbreMembre);
                  if (
                    this.nbreMembre >= Number(this.intervalles[i].nbrMembreMin) &&
                    this.nbreMembre <= Number(this.intervalles[i].nbrMembreMax) &&
                    this.nbreMembre < Number(this.intervalles[i + 1].nbrMembreMin)
                  ) {
                    console.log('dans le if');
                    this.montantApayer = this.nbreMembre * Number(this.intervalles[i].prixUnitraire);
                    console.log('  this.montantApayerInter', this.montantApayer);
                  } else if (
                    this.nbreMembre < Number(this.intervalles[i].nbrMembreMin) &&
                    this.nbreMembre < Number(this.intervalles[i + 1].nbrMembreMin)
                  ) {
                    console.log('dans le else if');
                    this.montantApayer = this.nbreMembre * Number(this.intervalles[i].prixUnitraire);
                    break;
                  } else if (
                    this.nbreMembre > Number(this.intervalles[i].nbrMembreMax) &&
                    this.nbreMembre >= Number(this.intervalles[i + 1].nbrMembreMin) &&
                    this.nbreMembre <= Number(this.intervalles[i + 1].nbrMembreMax)
                  ) {
                    console.log('dans le else if2');
                    this.montantApayer = this.nbreMembre * Number(this.intervalles[i + 1].prixUnitraire);
                    console.log('  this.montantApayer', this.montantApayer);
                  } else if (this.nbreMembre >= Number(this.intervalles[i + 1].nbrMembreMax)) {
                    console.log('dans le else if2');
                    this.montantApayer = this.nbreMembre * Number(this.intervalles[i + 1].prixUnitraire);
                    console.log('  this.montantApayer', this.montantApayer);
                  }
                }
              }
            }
          }
        });
    }
  }*/

  calculMntTotal(): void {
    console.log('dans calcul montant111', this.duree?.typeCotisation?.code);
    console.log('adhesionsGroupe', this.nbreMembre);
    console.log('structureId', this.id_structure_connect);
    console.log('typeCotisation', this.duree?.typeCotisation?.code);
    let page;
    const pageToLoad: number = page ?? this.page ?? 1;
    if (this.id_structure_connect && this.duree?.typeCotisation?.code) {
      this.intervalleService
        .queryListTC({
          page: pageToLoad - 1,
          size: this.itemsPerPage,
          structureId: this.id_structure_connect,
          typeCotisation: this.duree?.typeCotisation?.code,
          // size: 5,
        })
        .subscribe((res: HttpResponse<IIntervalle[]>) => {
          console.log('res.length', res.body?.length);
          if (res.body !== null) {
            this.intervalles = res.body;

            if (this.duree?.typeCotisation?.code!.toLocaleUpperCase().trim() === 'ANNUELLE') {
              if (this.adhesionsGroupe?.typeBeneficiaire?.estFe === true || this.adhesionsGroupe?.typeBeneficiaire?.estGratuit === true) {
                this.montantApayer = 0;
              } else {
                if (
                  this.adhesionsGroupe?.typeBeneficiaire?.montantCotisation !== undefined &&
                  this.adhesionsGroupe?.typeBeneficiaire?.montantCotisation !== null
                ) {
                  this.montantApayer = this.adhesionsGroupe?.typeBeneficiaire?.montantCotisation * this.nbreMembre;
                } else {
                  this.montantApayer = 0;
                }
              }
            } else if (this.duree?.typeCotisation?.code!.toLocaleUpperCase().trim() === 'SEMESTRIELLE') {
              if (this.adhesionsGroupe?.typeBeneficiaire?.estFe === true || this.adhesionsGroupe?.typeBeneficiaire?.estGratuit === true) {
                this.montantApayer = 0;
              } else {
                if (
                  this.adhesionsGroupe?.typeBeneficiaire?.montantCotisation !== undefined &&
                  this.adhesionsGroupe?.typeBeneficiaire?.montantCotisation !== null
                ) {
                  this.montantApayer = (this.adhesionsGroupe?.typeBeneficiaire?.montantCotisation * this.nbreMembre) / 2;
                } else {
                  this.montantApayer = 0;
                }
              }
            } else {
              this.montantApayer = 0;
            }
          }
        });
    }
  }

  ////////////////////////////////////////////////////////////////////////

  trackNatureOperationById(index: number, item: INatureOperation): any {
    return item.id;
  }
  trackIntervalleById(index: number, item: IIntervalle): any {
    return item.id;
  }

  trackCaisseById(index: number, item: ICaisse): any {
    return item.id;
  }

  trackTypeMoyenPaiementById(index: number, item: ITypeMoyenPaiement): any {
    return item.id;
  }

  trackCompteById(index: number, item: ICompte): any {
    return item.id;
  }

  trackJournalById(index: number, item: IJournal): any {
    return item.id;
  }

  trackCompteBancaireById(index: number, item: ICompteBancaire): any {
    return item.id;
  }

  getMoyenPaiement(): void {
    this.caisseOrBank = this.editForm.get(['caisseOrBank'])!.value;
    console.log('  ++++++++++++++++++++++++ ', this.caisseOrBank);
    if (this.caisseOrBank !== null && this.operation) {
      this.editForm.patchValue({
        moyenPaiementId: this.caisseOrBank?.id,
      });
      this.operation.moyenPaiementId = this.caisseOrBank?.id;
      const journal: IJournal = {
        id: this.caisseOrBank?.journalId,
      };
      this.operation.journal = journal;
      this.operation.typeMoyenPaiementSelected = this.caisseOrBank?.typeMoyenPaiement;
    }
  }

  getComptesByNatureOperation(natureOperation: INatureOperation | undefined | null): void {
    this.comptesFiltresPrinc = [];
    this.comptesFiltresSecond = [];
    if (this.operation !== undefined && natureOperation != null) {
      this.operation.natureOperation = natureOperation;
      this.operation.typeMoyenPaiement = natureOperation.typeMoyenPaiement;
    }

    // RECUPERATION DU COMPTE PRINCIPAL DE LA NATURE D'OPERATION
    if (this.comptes !== undefined && this.comptes !== null) {
      this.comptesFiltresPrinc = this.comptes.filter(compte => compte.id === natureOperation?.comptePrincipal?.id);
    }
    // RECUPERATION DU COMPTE SECONDAIRE DE LA NATURE D'OPERATION
    if (natureOperation?.compteSecondaire) {
      if (this.comptes !== undefined && this.comptes !== null) {
        this.comptesFiltresSecond = this.comptes.filter(compte => compte.id === natureOperation?.compteSecondaire?.id);
      }
    }
    if (natureOperation?.typeMoyenPaiement !== undefined && natureOperation.typeMoyenPaiement !== null) {
      this.getMoyenPaiementAndJournalByTMP(natureOperation.typeMoyenPaiement);
    }

    if (this.comptesFiltresPrinc.length > 0 && this.operation !== undefined && this.operation != null) {
      this.operation.sousComptePrinc = this.comptesFiltresPrinc[0];
    }
    if (this.comptesFiltresSecond.length > 0 && this.operation !== undefined && this.operation != null) {
      this.operation.sousCompteSecond = this.comptesFiltresSecond[0];
    }
  }

  getMoyenPaiementAndJournalByTMP(typemoyenpaiement: ITypeMoyenPaiement): void {
    // RECUPERATION DES CAISSES SELON LA STRUCTURE CONNECTEE
    if (typemoyenpaiement.code === 'C') {
      this.caissesFiltresStruct = [];
      if (this.caisses !== undefined) {
        this.caissesFiltresStruct = this.caisses.filter(caisse => caisse.structureId === this.id_structure_connect);
      }

      if (this.caissesFiltresStruct.length === 1 && this.operation !== undefined) {
        this.operation.moyenPaiementId = this.caissesFiltresStruct[0].id;
      }
      if (this.operation !== undefined) {
        this.operation.typeMoyenPaiementSelected = 'CAISSE';
      }
    }
    // RECUPERATION DES COMPTES BANCAIRE SELON LA STRUCTURE CONNECTEE
    else if (typemoyenpaiement.code === 'B') {
      this.comptesbancaireFiltresStruct = [];
      if (this.comptesbancaire !== undefined) {
        this.comptesbancaireFiltresStruct = this.comptesbancaire.filter(
          comptebancaire => comptebancaire.structureId === this.id_structure_connect
        );
        // alert(this.comptesbancaireFiltresStruct.length);
      }
      if (this.operation !== undefined) {
        this.operation.typeMoyenPaiementSelected = 'BANQUE';
      }
    } else if (typemoyenpaiement.code === 'BC') {
      this.caisseOrBanks = [];
      if (this.id_structure_connect) {
        this.caisseService.queryCaisseStructConnect(this.id_structure_connect).subscribe(
          (res: HttpResponse<ICaisse[]>) => {
            if (res.body !== undefined && res.body !== null) {
              for (const caiss of res.body) {
                const caisseOrBank = new CaisseOrBank();
                caisseOrBank.id = caiss.id;
                caisseOrBank.libelle = caiss.denomination;
                caisseOrBank.typeMoyenPaiement = 'CAISSE';
                //JOURNAL CAISSE
                if (caiss?.compte?.id !== undefined && caiss?.compte?.id !== null && this.id_structure_connect) {
                  this.journalService.findByCompte(caiss.compte.id, this.id_structure_connect).subscribe(
                    (resJournal: HttpResponse<IJournal>) => {
                      caisseOrBank.journalId = resJournal.body?.id;
                    },
                    (resErreur2: HttpErrorResponse) => this.onError(resErreur2.message)
                  );
                }

                if (this.caisseOrBanks !== undefined) {
                  this.caisseOrBanks.push(caisseOrBank);
                }
              }
            }
          },
          (resErreur1: HttpErrorResponse) => this.onError(resErreur1.message)
        );
      }

      if (this.id_structure_connect) {
        this.comptebancaireService.getCompteBancaireByStructure(this.id_structure_connect).subscribe(
          (res: HttpResponse<ICompteBancaire[]>) => {
            if (res.body !== undefined && res.body !== null) {
              for (const bank of res.body) {
                const caisseOrBank = new CaisseOrBank();
                caisseOrBank.id = bank.id;
                caisseOrBank.libelle = bank.intituleCompte;
                caisseOrBank.typeMoyenPaiement = 'BANQUE';
                //JOURNAL BANQUE
                if (bank?.compte?.id !== undefined && bank.compte.id !== null && this.id_structure_connect) {
                  this.journalService.findByCompte(bank.compte.id, this.id_structure_connect).subscribe(
                    (resJournal: HttpResponse<IJournal>) => {
                      caisseOrBank.journalId = resJournal.body?.id;
                    },
                    (resErreur2: HttpErrorResponse) => this.onError(resErreur2.message)
                  );
                }

                if (this.caisseOrBanks !== undefined) {
                  this.caisseOrBanks.push(caisseOrBank);
                }
              }
            }
          },
          (resErreur1: HttpErrorResponse) => this.onError(resErreur1.message)
        );
      }
    }

    this.journalsFiltres = [];
    if (this.journals !== undefined) {
      this.journalsFiltres = this.journals.filter(
        journal => journal.typeMoyenPaiement != null && journal.typeMoyenPaiement.id === typemoyenpaiement.id
      );
    }

    if (this.journalsFiltres.length > 0 && this.operation !== undefined) {
      this.operation.journal = this.journalsFiltres[0];
    }
  }

  trackTypePieceById(index: number, item: ITypePiece): any {
    return item.id;
  }
  getJournalCaisse(): void {
    this.caisseService.find(this.editForm.get(['moyenPaiementId'])!.value).subscribe(
      (res: HttpResponse<ICaisse>) => {
        if (res.body !== null) {
          if (res.body !== undefined && res.body !== null) {
            this.journalsFiltres = [];
            if (this.journals !== undefined) {
              this.journalsFiltres = this.journals.filter(
                journal => journal.compte?.numero != null && journal.compte?.numero === res.body?.compte?.numero
              );
            }
            if (this.journalsFiltres.length > 0 && this.operation !== undefined) {
              this.operation.journal = this.journalsFiltres[0];
            }
          } else {
            this.clickevent.emit('journal introuvable');
            this.activeModal.dismiss('Cross click');
          }
        }
      },
      (res: HttpErrorResponse) => {
        this.onError(res.message);
        this.clickevent.emit('caisse introuvable');
        this.activeModal.dismiss('Cross click');
      }
    );
  }

  getJournalBanque(): void {
    this.comptebancaireService.find(this.editForm.get(['moyenPaiementId'])!.value).subscribe(
      (res: HttpResponse<ICaisse>) => {
        if (res.body !== null) {
          if (res.body !== undefined && res.body !== null) {
            this.journalsFiltres = [];
            if (this.journals !== undefined) {
              this.journalsFiltres = this.journals.filter(
                journal => journal.compte?.numero != null && journal.compte?.numero === res.body?.compte?.numero
              );
            }
            if (this.journalsFiltres.length > 0 && this.operation !== undefined) {
              this.operation.journal = this.journalsFiltres[0];
            }
          } else {
            this.clickevent.emit('journal introuvable');
            this.activeModal.dismiss('Cross click');
          }
        }
      },
      (res: HttpErrorResponse) => {
        this.onError(res.message);
        this.clickevent.emit('banque introuvable');
        this.activeModal.dismiss('Cross click');
      }
    );
  }

  save(): void {
    console.log('  this.id_structure_connect', this.adhesionsGroupe);
    this.isSaving = true;
    this.operation.moyenPaiementId = this.editForm.get(['moyenPaiementId'])!.value;
    this.operation.dateOperation = dayjs(this.editForm.get(['dateOperation'])!.value, DATE_TIME_FORMAT);
    this.operation.userInsert = this.id_user_connect;
    this.operation.structureId = this.id_structure_connect;
    this.operation.typePiece = this.editForm.get(['typePiece'])!.value;
    this.operation.numeroPiece = this.editForm.get(['numeroPiece'])!.value;
    this.operation.observation = this.editForm.get(['libelleOperation'])!.value;
    this.operation.montant = this.editForm.get(['montant'])!.value;
    this.operation.natureOperation = this.natureOperation;
    console.log(' this.operation', this.operation);
    const cotisation = new Cotisation();
    cotisation.structureId = this.id_structure_connect;
    cotisation.dateCotisation = this.editForm.get(['dateCotisation'])!.value;
    cotisation.dateDebut = this.editForm.get(['dateCotisation'])!.value;
    cotisation.montant = this.editForm.get(['montant'])!.value;
    cotisation.typeCotisation = this.editForm.get(['duree'])!.value.typeCotisation;
    cotisation.userInsertId = this.stateStorageService.getUserInfos().id;
    cotisation.typeBeneficiaire = this.adhesionsGroupe?.typeBeneficiaire;
    cotisation.operation = this.operation;
    console.log(' cotisation', cotisation);
    if (cotisation.dateCotisation! < this.operation.dateOperation) {
      Swal.fire("La date d'opération ne doit pas être antérieure à celle de la cotisation", 'Erreur ', 'error');
      return;
    }
    // if (this.adhesionsGroupe?.cotisation?.estPaye === false) {
    this.subscribeToSaveResponse(this.cotisationService.create(cotisation, Number(this.adhesionsGroupe?.id)));

    //window.location.reload();
    //  }
  }

  /* save(): void {
    console.log("  this.id_structure_connect",  this.id_structure_connect)
      this.isSaving = true;


      this.operation.moyenPaiementId = this.editForm.get(['moyenPaiementId'])!.value;
      this.operation.dateOperation = dayjs(this.editForm.get(['dateOperation'])!.value, DATE_TIME_FORMAT);
      this.operation.userInsert = this.id_user_connect;
      this.operation.structureId = this.id_structure_connect;
      this.operation.typePiece = this.editForm.get(['typePiece'])!.value;
      this.operation.numeroPiece = this.editForm.get(['numeroPiece'])!.value;
      this.operation.observation = this.editForm.get(['libelleOperation'])!.value;
      this.operation.montant = this.editForm.get(['montant'])!.value;

     /* this.cotisation.structureId= this.id_structure_connect;
      this.cotisation.dateCotisation= this.editForm.get(['dateCotisation'])!.value;
      this.cotisation.montant=this.editForm.get(['montant'])!.value/this.nbreMembre;*/

  /*   const cotisationAvance: ICotisation = {
        structureId: this.stateStorageService.getUserInfos().idStructure,
        dateCotisation: this.editForm.get(['dateCotisation'])!.value,
        montant: this.editForm.get(['montant'])!.value/this.nbreMembre,
      };



      const cotisationOperation: ICotisationOperation = {
        cotisation: cotisationAvance,
        operation: this.operation,
        nbreMois: this.editForm.get(['duree'])!.value,

      };

      const cotisationOperationRenouvellement: ICotisationOperationRenouvellement = {
        cotisation: cotisationAvance,
        operation: this.operation,
        nbreMois: this.editForm.get(['duree'])!.value,
        dateDebut: this.adhesionsGroupe?.cotisation?.dateDebut,
        dateFin: this.adhesionsGroupe?.cotisation?.dateFin,
      };

      console.log('adhperationnnn', cotisationOperation);
      if (this.adhesionsGroupe?.cotisation?.estPaye === false) {
        this.subscribeToSaveResponse(this.cotisationService.paiementCotisationAvance(cotisationOperation));
        window.location.reload();
      } else {
        this.subscribeToSaveResponse(this.cotisationService.paiementCotisationRenouvellement(cotisationOperationRenouvellement));
      }

  } */

  /*
   save(): void {
    console.log('fffff', this.operation);
    if (this.adhesionsGroupe?.cotisation !== undefined && this.adhesionsGroupe?.cotisation !== null && this.operation) {
      this.isSaving = true;

      const cotisationAvance: ICotisation = {
        id: this.adhesionsGroupe.cotisation.id,
        structureId: this.stateStorageService.getUserInfos().idStructure,
        dateCotisation: this.editForm.get(['dateCotisation'])!.value,
        montant: this.editForm.get(['montant'])!.value,
      };
      this.operation.moyenPaiementId = this.editForm.get(['moyenPaiementId'])!.value;
      this.operation.dateOperation = dayjs(this.editForm.get(['dateOperation'])!.value, DATE_TIME_FORMAT);
      this.operation.userInsert = this.id_user_connect;
      this.operation.structureId = this.id_structure_connect;
      this.operation.typePiece = this.editForm.get(['typePiece'])!.value;
      this.operation.numeroPiece = this.editForm.get(['numeroPiece'])!.value;
      this.operation.observation = this.editForm.get(['libelleOperation'])!.value;
      this.operation.montant = this.editForm.get(['montant'])!.value;
       alert(this.operation.journal?.id);
       alert(this.editForm.get(['duree'])!.value)

      // if()
      const cotisationOperation: ICotisationOperation = {
        cotisation: cotisationAvance,
        operation: this.operation,
        nbreMois: this.editForm.get(['duree'])!.value,

      };

      const cotisationOperationRenouvellement: ICotisationOperationRenouvellement = {
        cotisation: cotisationAvance,
        operation: this.operation,
        nbreMois: this.editForm.get(['duree'])!.value,
        dateDebut: this.adhesionsGroupe?.cotisation?.dateDebut,
        dateFin: this.adhesionsGroupe?.cotisation?.dateFin,
      };

      console.log('adhperationnnn', cotisationOperation);
      if (this.adhesionsGroupe?.cotisation?.estPaye === false) {
        this.subscribeToSaveResponse(this.cotisationService.paiementCotisationAvance(cotisationOperation));
        window.location.reload();
      } else {
        this.subscribeToSaveResponse(this.cotisationService.paiementCotisationRenouvellement(cotisationOperationRenouvellement));
      }
    }
  }  */

  close(): void {
    this.clickevent.emit('close');
    this.activeModal.dismiss('Cross click');
    this.activeModal.dismiss('Succès');
  }

  incomingfile(event: any): void {
    this.file = event.target.files[0];
  }

  protected onError(errorMessage: string): void {
    this.isSaving = false;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ICotisation>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      (res: any) => this.onSaveSuccess(res.body),
      (res: any) => this.onSaveError(res.error.title !== undefined ? res.error.title : null)
    );
  }

  protected onSaveSuccess(ad: IAdhesion): void {
    if (ad) {
      this.isSaving = false;
      this.adhesionGroupe = ad;
      this.clickevent.emit('success ajout');
    }

    // console.log('this.piece.id',this.piece.id);
    // alert(this.piece.id);
  }

  protected onSaveError(msgErreur: string): void {
    // Api for inheritance.
    this.msgErreur = msgErreur;
    this.clickevent.emit('echec ajout');
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
    this.close();
  }
}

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

import { CODE_NATURE_OPERATION_DROITADHESION } from 'app/app.constants';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';
import { ITypePiece } from 'app/entities/type-piece/type-piece.model';
import { CaisseOrBank, ICaisseOrBank } from 'app/shared/model/CaisseOrBank';
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { NatureOperationService } from 'app/entities/nature-operation/service/nature-operation.service';
import { CaisseService } from 'app/entities/caisse/service/caisse.service';
import { JournalService } from 'app/entities/journal/service/journal.service';
import { TypePieceService } from 'app/entities/type-piece/service/type-piece.service';
import { CompteBancaireService } from 'app/entities/compte-bancaire/service/compte-bancaire.service';
import { ExerciceService } from 'app/entities/exercice/exercice.service';
import { AdhesionService } from 'app/entities/adhesion/service/adhesion.service';
import { IAdhesionOperation } from 'app/shared/model/adhesion-operation.model';
import { OperationService } from 'app/entities/operation';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';

@Component({
  templateUrl: './paiement-droit-adhesion.html',
  providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }],
})
export class PaiementDroitAdhesionComponent {
  dateOperationDp: any;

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

  id_user_connect?: number;
  id_structure_connect?: number;

  dateOperation?: dayjs.Dayjs;

  operation!: IOperation;
  natureOperation?: INatureOperation;

  montantApayer?: number;

  libelleAdhesion?: string | null;

  caisseOrBanks?: ICaisseOrBank[];
  caisseOrBank?: ICaisseOrBank;
  banqueCaisse?: string;
  libelle?: string;
  numeroPiece?: string;
  montant?: string;
  dateAdhesion?: any;

  typePiece?: ITypePiece;

  // Type Beneficiaires
  typeBeneficiaires!: ITypeBeneficiaire[];
  typeBeneficiaire?: any;

  @Input() adhesionsGroupe?: IAdhesion;
  @Output() clickevent = new EventEmitter<string>();
  @Output() adhesion?: IAdhesion;

  isSaving = false;

  editForm = this.fb.group({
    dateOperation: [null, [Validators.required]],
    natureOperation: [],
    banqueCaisse: [],
    libelle: [null, [Validators.required]],
    typePiece: [null, [Validators.required]],
    numeroPiece: [null, [Validators.required]],
    montant: [null, [Validators.required]],
    typeBeneficiaire: [],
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
    protected typeBeneficiaireService: TypeBeneficiaireService,
    protected exerciceService: ExerciceService,
    protected eventManager: EventManager,
    public activeModal: NgbActiveModal,
    protected fb: FormBuilder,
    protected adhesionService: AdhesionService
  ) {}

  ngOnInit(): void {
    this.config.maxDate = {
      year: this.calendar.getToday().year,
      month: this.calendar.getToday().month,
      day: this.calendar.getToday().day,
    };
    this.dateAdhesion = this.adhesionsGroupe?.dateInsert;
    // this.montantApayer = this.adhesionsGroupe?.typeGroupe?.droitAdhesion;
    if (this.adhesionsGroupe?.denomination !== null && this.adhesionsGroupe?.denomination !== undefined) {
      this.libelleAdhesion = "Paiement droit d'ahésion ".concat(this.adhesionsGroupe?.denomination);
    }
    this.typeBeneficiaire = this.adhesionsGroupe?.typeBeneficiaire?.libelle;

    if (this.adhesionsGroupe?.adhesionType === 'FAMILLE') {
      //  this.montantApayer = 1000;
      this.montantApayer = this.adhesionsGroupe?.typeBeneficiaire?.montantDroitAdhesion;
    } else {
      this.montantApayer = this.adhesionsGroupe!.nbrAdherent! * this.adhesionsGroupe!.typeBeneficiaire!.montantDroitAdhesion!;
    }
    this.isSaving = false;
    this.typePieceService.query().subscribe((res: HttpResponse<ITypePiece[]>) => {
      if (res.body !== null) {
        if (res.body !== undefined && res.body !== null) {
          this.typepieces = res.body;
        }
      }
    });
    this.caisseOrBank = new CaisseOrBank();
    this.id_user_connect = this.stateStorageService.getUserInfos().id;
    // ID User connecté
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    // ID Structure du user connecté
    this.isSaving = false;
    this.operation = new Operation();
    this.natureoperations = [];
    this.caisses = [];
    this.comptes = [];
    this.journals = [];

    this.typeBeneficiaireService
      .queryTypeBeneficiaireByTypeStructure(this.stateStorageService.getUserInfos().idTypeStructure!)
      .pipe(map((response: HttpResponse<ITypeBeneficiaire[]>) => response.body))
      .subscribe(
        (res: ITypeBeneficiaire[] | null) => {
          this.typeBeneficiaires = res!;
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );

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
                // this.comptesbancaire = resComptebancaire.body;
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
                      .findByCode(CODE_NATURE_OPERATION_DROITADHESION, this.stateStorageService.getUserInfos().idTypeStructure ?? 0)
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

                          //this.natureoperationsFiltres = this.natureoperations.filter(natureoperation => natureoperation.id === this.natureOperation.id);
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
    }
  }

  trackNatureOperationById(index: number, item: INatureOperation): any {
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
      if (this.operation !== undefined) {
        this.operation.typeMoyenPaiementSelected = 'CAISSE';
      }
    }
    // RECUPERATION DES COMPTES BANCAIRE SELON LA STRUCTURE CONNECTEE
    else if (typemoyenpaiement.code === 'B') {
      if (this.operation !== undefined) {
        this.operation.typeMoyenPaiementSelected = 'BANQUE';
      }
    } else if (typemoyenpaiement.code === 'BC') {
      this.caisseOrBanks = [];
      if (this.caissesFiltresStruct !== undefined && this.caissesFiltresStruct !== null) {
        for (const caiss of this.caissesFiltresStruct) {
          // JOURNAL CAISSE
          if (caiss?.compte?.id !== undefined && caiss?.compte?.id !== null && this.id_structure_connect) {
            // alert(caiss.compte.id);
            this.journalService.findByCompte(caiss.compte.id, this.id_structure_connect).subscribe(
              (resJournal: HttpResponse<IJournal>) => {
                const caisseOrBank = new CaisseOrBank();
                if (resJournal.body) {
                  caisseOrBank.id = caiss.id;
                  caisseOrBank.libelle = caiss.denomination;
                  caisseOrBank.typeMoyenPaiement = 'CAISSE';
                  caisseOrBank.journalId = resJournal.body?.id;
                } else {
                  this.clickevent.emit('journal caisse introuvable');
                  this.activeModal.dismiss('Cross click');
                }

                if (caisseOrBank.journalId && this.caisseOrBanks) {
                  this.caisseOrBanks.push(caisseOrBank);
                } else {
                  this.clickevent.emit('journal caisse introuvable');
                  this.activeModal.dismiss('Cross click');
                }
              },
              (resErreur2: HttpErrorResponse) => {
                this.onError(resErreur2.message);
                this.clickevent.emit('journal caisse introuvable');
                this.activeModal.dismiss('Cross click');
              }
            );
          }
        }
      }
      if (this.comptesbancaireFiltresStruct !== undefined && this.comptesbancaireFiltresStruct !== null) {
        for (const bank of this.comptesbancaireFiltresStruct) {
          // JOURNAL BANQUE
          if (bank?.compte?.id !== undefined && bank.compte.id !== null && this.id_structure_connect) {
            //alert(bank.compte.id);
            this.journalService.findByCompte(bank.compte.id, this.id_structure_connect).subscribe(
              (resJournal: HttpResponse<IJournal>) => {
                const caisseOrBank = new CaisseOrBank();
                if (resJournal.body) {
                  caisseOrBank.id = bank.id;
                  caisseOrBank.libelle = bank.intituleCompte;
                  caisseOrBank.typeMoyenPaiement = 'BANQUE';
                  caisseOrBank.journalId = resJournal.body?.id;
                } else {
                  this.clickevent.emit('journal banque introuvable');
                  this.activeModal.dismiss('Cross click');
                }
                if (caisseOrBank.journalId && this.caisseOrBanks) {
                  this.caisseOrBanks.push(caisseOrBank);
                } else {
                  this.clickevent.emit('journal banque introuvable');
                  this.activeModal.dismiss('Cross click');
                }
              },
              (resErreur2: HttpErrorResponse) => {
                this.onError(resErreur2.message);
                this.clickevent.emit('journal banque introuvable');
                this.activeModal.dismiss('Cross click');
              }
            );
          }
        }
      }
    }
  }

  getJournalBanque(): void {
    this.journalsFiltres = [];
    if (this.journals !== undefined) {
      this.journalsFiltres = this.journals.filter(
        journal => journal.compte?.id != null && journal.compte?.id === this.editForm.get(['moyenPaiementId'])!.value
      );
    }

    if (this.journalsFiltres.length > 0 && this.operation !== undefined) {
      this.operation.journal = this.journalsFiltres[0];
    }
  }

  getJournalCaisse(): void {
    this.journalsFiltres = [];
    if (this.journals !== undefined) {
      this.journalsFiltres = this.journals.filter(
        journal => journal.compte?.id != null && journal.compte?.id === this.editForm.get(['moyenPaiementId'])!.value
      );
    }

    if (this.journalsFiltres.length > 0 && this.operation !== undefined) {
      this.operation.journal = this.journalsFiltres[0];
    }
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

  trackTypePieceById(index: number, item: ITypePiece): any {
    return item.id;
  }

  save(): void {
    if (this.adhesionsGroupe !== undefined && this.adhesionsGroupe !== null) {
      this.isSaving = true;
      if (this.operation) {
        this.operation.montant = this.editForm.get(['montant'])!.value;
        this.operation.moyenPaiementId = this.editForm.get(['moyenPaiementId'])!.value;
        this.operation.observation = this.editForm.get(['libelle'])!.value;
        this.operation.dateOperation = dayjs(this.editForm.get(['dateOperation'])!.value, DATE_TIME_FORMAT);
        this.operation.userInsert = this.id_user_connect;
        this.operation.structureId = this.id_structure_connect;
        this.operation.typePiece = this.editForm.get(['typePiece'])!.value;
        this.operation.numeroPiece = this.editForm.get(['numeroPiece'])!.value;
      }
      const adhesionOperation: IAdhesionOperation = {
        adhesion: this.adhesionsGroupe,
        operation: this.operation,
      };
      console.log('adhesionOperation', adhesionOperation);

      this.subscribeToSaveResponse(this.adhesionService.paiementFraisAdhesionGroupe(adhesionOperation));
    }
  }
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

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IAdhesion>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      (res: any) => this.onSaveSuccess(res.body),
      (res: any) => this.onSaveError(res.error.errorKey !== undefined ? res.error.errorKey : null)
    );
  }
  protected onSaveSuccess(ad: IAdhesion): void {
    this.isSaving = false;
    this.adhesion = ad;
    this.clickevent.emit('success ajout');
  }

  protected onSaveError(msgErreur: string): void {
    // Api for inheritance.
    this.clickevent.emit('echec ajout');
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
    this.close();
  }
}

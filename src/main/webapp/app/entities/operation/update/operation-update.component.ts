import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable, from, Subject } from 'rxjs';
import { debounceTime, filter, map } from 'rxjs/operators';
import { Ecriture } from 'app/entities/ecriture/model/ecriture.model';
import { NgbAlert, NgbCalendar, NgbDateParserFormatter, NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { OperationService } from 'app/entities/operation/service/operation.service';
import { CaisseService } from 'app/entities/caisse/service/caisse.service';
import { TypeMoyenPaiementService } from 'app/entities/type-moyen-paiement';
import { CompteService } from 'app/entities/compte';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { TypePieceService } from 'app/entities/type-piece/service/type-piece.service';
import { DatePipe } from '@angular/common';
import { EcritureService } from 'app/entities/ecriture/ecriture.service';
import { JournalService } from 'app/entities/journal/service/journal.service';
import { INatureOperation } from 'app/entities/nature-operation/model/nature-operation.model';
import { ITypeMoyenPaiement } from 'app/entities/type-moyen-paiement/model/type-moyen-paiement.model';
import { ITypePiece } from 'app/entities/type-piece/type-piece.model';
import { ICaisse } from 'app/entities/caisse/model/caisse.model';
import { IJournal } from 'app/entities/journal/model/journal.model';
import { ICompteBancaire } from 'app/entities/compte-bancaire/model/compte-bancaire.model';
import { CaisseOrBank, ICaisseOrBank } from 'app/shared/model/CaisseOrBank';
import { ICompte } from 'app/entities/compte/model/compte.model';
import { IOperation } from 'app/entities/operation/model/operation.model';
import { NgbDateFRParserFormatter } from 'app/shared/date/dateformat';
import * as dayjs from 'dayjs';
import { IMoyenPaiement } from 'app/shared/model/moyen-paiement.model';
import { NatureOperationService } from 'app/entities/nature-operation/service/nature-operation.service';
import { CompteBancaireService } from 'app/entities/compte-bancaire/service/compte-bancaire.service';

@Component({
  selector: 'jhi-operation-update',
  templateUrl: './operation-update.component.html',
  styleUrls: ['./operation.scss'],
  providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }],
})
export class OperationUpdateComponent implements OnInit {
  operation!: IOperation;
  isSaving?: boolean;
  dateOperationDp: any;

  natureoperations?: INatureOperation[];
  caisses?: ICaisse[];
  comptesbancaire?: ICompteBancaire[];
  comptesbancaireFiltresStruct?: ICompteBancaire[];
  typemoyenpaiements?: ITypeMoyenPaiement[];
  moyenpaiements?: IMoyenPaiement[];

  typepieces?: ITypePiece[];
  dateHeureInsert?: string;
  fromDate?: string;

  caisseOrBanks?: ICaisseOrBank[];
  id_user_connect?: number;
  id_structure_connect?: number;
  id_type_structure_connect?: number;
  id_operation?: number;
  dateOperation?: dayjs.Dayjs;
  ecriturecomp?: Ecriture;
  // formatter?: DateTimeFormatter;

  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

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
    protected typePieceService: TypePieceService,
    protected comptebancaireService: CompteBancaireService,
    private datePipe: DatePipe,
    protected ecritureService: EcritureService,
    protected journalService: JournalService
  ) {}
  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(15000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }
  ngOnInit(): void {
    this.initMessage();
    this.id_user_connect = this.stateStorageService.getUserInfos().id; //ID User connecté
    this.id_type_structure_connect = this.stateStorageService.getUserInfos().idTypeStructure; //ID Type Structure du user connecté

    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure du user connecté

    this.isSaving = false;

    this.activatedRoute.data.subscribe(({ operation }) => {
      this.operation = operation;
    });
    if (this.id_type_structure_connect) {
      this.natureOperationService.queryNatureOpeByTypeStructConnect(this.id_type_structure_connect).subscribe(
        (res: HttpResponse<INatureOperation[]>) => {
          if (res.body) {
            this.natureoperations = res.body;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }

    this.typeMoyenPaiementService.query().subscribe(
      (res: HttpResponse<ITypeMoyenPaiement[]>) => {
        if (res.body) {
          this.typemoyenpaiements = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    this.typePieceService.query().subscribe(
      (res: HttpResponse<ITypePiece[]>) => {
        if (res.body) {
          this.typepieces = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    if (this.operation.id === undefined) {
      const today = dayjs().startOf('day');
      this.dateOperation = today;
    } else {
      // this.dateOperation = moment(this.operation.dateOperation.toString());
    }
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    if (this.operation.moyenPaiementId !== undefined) {
      this.isSaving = true;
      // this.operation.dateOperation = moment(this.dateOperation, DATE_TIME_FORMAT);

      if (this.operation.id !== undefined) {
        // this.subscribeToSaveResponse(this.operationService.update(this.operation));
        this.operation.userInsert = this.id_user_connect;
        this.operation.structureId = this.id_structure_connect;
        this.subscribeToSaveResponse(this.operationService.create(this.operation));
      } else {
        this.operation.userInsert = this.id_user_connect;
        this.operation.structureId = this.id_structure_connect;
        this.id_operation = this.operation.id;
        /* console.log('this.operation', this.operation);
        this.isSaving = false;
        return ; */
        this.subscribeToSaveResponse(this.operationService.create(this.operation));
      }
    }
  }

  getMoyenPaiementByTMP(natureOperation: INatureOperation): void {
    console.log('  ---------------------- nature operation -------------------------', natureOperation);
    this.operation.typeMoyenPaiement = natureOperation.typeMoyenPaiement;
    this.operation.sousComptePrinc = natureOperation.comptePrincipal;
    this.operation.sousCompteSecond = natureOperation.compteSecondaire;
    if (natureOperation?.typeMoyenPaiement?.code && this.id_structure_connect) {
      switch (natureOperation.typeMoyenPaiement.code) {
        case 'C': {
          console.log('   --------------C-----------');
          this.operation.typeMoyenPaiementSelected = 'CAISSE';
          this.caisseService.queryCaisseStructConnect(this.id_structure_connect).subscribe(
            (res: HttpResponse<ICaisse[]>) => {
              if (res.body) {
                this.caisses = res.body;
              }

              console.log(' ###################  ', this.caisses);
            },
            (res: HttpErrorResponse) => this.onError(res.message)
          );
          if (natureOperation?.typeMoyenPaiement?.id) {
            this.journalService.findByTypeMoyenPaiement(natureOperation.typeMoyenPaiement.id).subscribe(
              (res: HttpResponse<IJournal>) => {
                if (res.body) {
                  this.operation.journal = res.body;
                }
              },
              (res: HttpErrorResponse) => this.onError("Le Type Moyen Paiement de cette nature d'opération n'est pas lié à un journal.")
            );
          }

          break;
        }
        case 'B': {
          console.log('   --------------B-----------');
          this.operation.typeMoyenPaiementSelected = 'BANQUE';
          this.comptebancaireService.getCompteBancaireByStructure(this.id_structure_connect).subscribe(
            (res: HttpResponse<ICompteBancaire[]>) => {
              if (res.body) {
                this.comptesbancaire = res.body;
              }
            },
            (res: HttpErrorResponse) => this.onError(res.message)
          );
          if (natureOperation?.typeMoyenPaiement?.id) {
            this.journalService.findByTypeMoyenPaiement(natureOperation.typeMoyenPaiement.id).subscribe(
              (res: HttpResponse<IJournal>) => {
                if (res.body) {
                  this.operation.journal = res.body;
                }
              },
              (res: HttpErrorResponse) => this.onError("Le Type Moyen Paiement de cette nature d'opération n'est pas lié à un journal.")
            );
          }

          break;
        }
        case 'BC': {
          console.log('   --------------BC-----------');
          this.caisseOrBanks = [];
          this.caisseService.queryCaisseStructConnect(this.id_structure_connect).subscribe(
            (res: HttpResponse<ICaisse[]>) => {
              if (res.body) {
                for (const caiss of res.body) {
                  const caisseOrBank = new CaisseOrBank();
                  caisseOrBank.id = caiss.id;
                  caisseOrBank.libelle = caiss.denomination;
                  caisseOrBank.typeMoyenPaiement = 'CAISSE';

                  //JOURNAL CAISSE
                  if (caiss?.compte?.id && this.id_structure_connect) {
                    this.journalService.findByCompte(caiss.compte.id, this.id_structure_connect).subscribe(
                      (resJournal: HttpResponse<IJournal>) => {
                        if (resJournal.body) {
                          caisseOrBank.journalId = resJournal.body.id;
                        }
                      },
                      (resJournal: HttpErrorResponse) => this.onError(resJournal.message)
                    );
                    if (this.caisseOrBanks) {
                      this.caisseOrBanks.push(caisseOrBank);
                    }
                  }
                }
              }
            },
            (res: HttpErrorResponse) => this.onError(res.message)
          );

          this.comptebancaireService.getCompteBancaireByStructure(this.id_structure_connect).subscribe(
            (res: HttpResponse<ICompteBancaire[]>) => {
              if (res.body) {
                for (const bank of res.body) {
                  const caisseOrBank = new CaisseOrBank();
                  caisseOrBank.id = bank.id;
                  caisseOrBank.libelle = bank.intituleCompte;
                  caisseOrBank.typeMoyenPaiement = 'BANQUE';

                  //JOURNAL BANQUE
                  if (bank?.compte?.id && this.id_structure_connect) {
                    this.journalService.findByCompte(bank.compte.id, this.id_structure_connect).subscribe(
                      (resJournal: HttpResponse<IJournal>) => {
                        if (resJournal.body) {
                          caisseOrBank.journalId = resJournal.body.id;
                        }
                      },
                      (resJournal: HttpErrorResponse) => this.onError(resJournal.message)
                    );
                    if (this.caisseOrBanks) {
                      this.caisseOrBanks.push(caisseOrBank);
                    }
                  }
                }
              }
            },
            (res: HttpErrorResponse) => this.onError(res.message)
          );

          console.log(' ###################  ', this.caisseOrBanks);
          break;
        }
        default: {
          //statements;
          break;
        }
      }
    }
  }

  getJournal(moyenPaiementId: number): void {
    if (this.caisseOrBanks) {
      for (const caisseOrBank of this.caisseOrBanks) {
        if (caisseOrBank.id === moyenPaiementId) {
          this.operation.typeMoyenPaiementSelected = caisseOrBank.typeMoyenPaiement;
          if (caisseOrBank.journalId) {
            this.journalService.find(caisseOrBank.journalId).subscribe(
              (res: HttpResponse<IJournal>) => {
                if (res.body) {
                  this.operation.journal = res.body;
                }
              },
              (res: HttpErrorResponse) => this.onError(res.message)
            );
          }
        }
      }
    }
  }

  DateHeureInsert(): void {
    const dateFormat = 'yyyy-MM-dd';
    const fromDate: Date = new Date();

    const dateInsert = this.datePipe.transform(fromDate, dateFormat);
    if (dateInsert !== null) {
      this.dateHeureInsert = dateInsert;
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

  trackTypePieceById(index: number, item: ITypePiece): any {
    return item.id;
  }

  trackCompteBancaireById(index: number, item: ICompteBancaire): any {
    return item.id;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IOperation>>): void {
    result.subscribe(
      (res: HttpResponse<IOperation>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    // this.jhiAlertService.info('Saisie operation réussie !', null, null);
    this.afficheMessage('Saisie operation réussie !', 'success');
    this.isSaving = false;
    this.previousState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected onError(errorMessage: string): void {
    // this.jhiAlertService.error(errorMessage, null, null);
    this.afficheMessage(errorMessage, 'danger');
  }
}

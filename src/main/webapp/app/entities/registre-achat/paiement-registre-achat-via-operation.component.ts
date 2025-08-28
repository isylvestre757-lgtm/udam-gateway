import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NatureOperationService } from 'app/entities/nature-operation';
import { CaisseService } from 'app/entities/caisse';
import { TypeMoyenPaiementService } from 'app/entities/type-moyen-paiement';
import { CompteService } from 'app/entities/compte';
import { JournalService } from 'app/entities/journal';
import { TypePieceService } from 'app/entities/type-piece/service/type-piece.service';
import { CompteBancaireService } from '../compte-bancaire';
import { DatePipe } from '@angular/common';
import { NgbDateFRParserFormatter } from '../../shared/util/dateformat';
import { NgbActiveModal, NgbDatepickerConfig, NgbCalendar, NgbDateParserFormatter } from '@ng-bootstrap/ng-bootstrap';
import { OperationService } from '../operation/operation.service';
import { RegistreAchatService } from './registre-achat.service';
import { CaisseOrBank, ICaisseOrBank } from 'app/shared/model/CaisseOrBank';
import { IRegistreAchat } from './model/registre-achat.model';
import { INatureOperation } from '../nature-operation/model/nature-operation.model';
import { ICaisse } from '../caisse/model/caisse.model';
import { ICompteBancaire } from '../compte-bancaire/model/compte-bancaire.model';
import { ITypeMoyenPaiement } from '../type-moyen-paiement/model/type-moyen-paiement.model';
import { IMoyenPaiement } from 'app/shared/model/moyen-paiement.model';
import { ICompte } from '../compte/model/compte.model';
import { IJournal } from '../journal/model/journal.model';
import { ITypePiece } from '../type-piece/type-piece.model';
import { Ecriture } from '../ecriture/model/ecriture.model';
import { IOperation, Operation } from '../operation/model/operation.model';
import * as dayjs from 'dayjs';
import { EcritureService } from '../ecriture/ecriture.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';

@Component({
  selector: 'jhi-operation-update',
  templateUrl: './paiement-registre-achat-via-operation.component.html',
  styleUrls: ['./paiement.scss'],
  providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }],
})
export class PaiementRegistreAchatViaOperationComponent implements OnInit {
  // @Input() operation: IOperation;
  @Input() registreAchat?: IRegistreAchat;

  @Output() clickevent = new EventEmitter<string>();

  isSaving?: boolean;
  dateOperationDp: any;

  natureoperations?: INatureOperation[];
  caisses?: ICaisse[];
  caissesFiltresStruct?: ICaisse[];
  comptesbancaire?: ICompteBancaire[];
  comptesbancaireFiltresStruct?: ICompteBancaire[];
  typemoyenpaiements?: ITypeMoyenPaiement[];
  moyenpaiements?: IMoyenPaiement[];

  comptes?: ICompte[];
  comptesFiltresPrinc?: ICompte[];
  comptesFiltresSecond?: ICompte[];
  journals?: IJournal[];
  journalsFiltres?: IJournal[];

  typepieces?: ITypePiece[];
  dateHeureInsert?: string;
  fromDate?: string;

  caisseOrBank?: ICaisseOrBank;
  caisseOrBanks?: ICaisseOrBank[];
  id_user_connect?: number;
  id_structure_connect?: number;
  id_type_structure_connect?: number;
  id_operation?: number;
  dateOperation?: dayjs.Dayjs | null;
  ecriturecomp?: Ecriture;

  operation!: IOperation;
  natureOperation?: INatureOperation;

  constructor(
    protected config: NgbDatepickerConfig,
    protected calendar: NgbCalendar,
    // protected jhiAlertService: JhiAlertService,
    protected operationService: OperationService,
    protected natureOperationService: NatureOperationService,
    protected caisseService: CaisseService,
    protected typeMoyenPaiementService: TypeMoyenPaiementService,
    protected compteService: CompteService,
    protected activatedRoute: ActivatedRoute,
    protected journalService: JournalService,
    protected typePieceService: TypePieceService,
    protected comptebancaireService: CompteBancaireService,
    private datePipe: DatePipe,
    protected ecritureService: EcritureService,
    private stateStorageService: StateStorageService,
    protected registreAchatService: RegistreAchatService,
    private activeModal: NgbActiveModal
  ) {}

  ngOnInit(): void {
    this.id_user_connect = this.stateStorageService.getUserInfos().id; // ID User connecté
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // ID Structure du user connecté
    this.id_type_structure_connect = this.stateStorageService.getUserInfos().idTypeStructure; // ID Type Structure du user connecté

    this.isSaving = false;

    this.operation = new Operation();
    this.natureoperations = [];
    this.caisses = [];
    this.comptes = [];
    this.journals = [];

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
    }
    /* else {
            this.dateOperation = moment(this.operation.dateOperation.toString());
        } */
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

    if (this.registreAchat?.id) {
      this.registreAchatService.find(this.registreAchat.id).subscribe(
        (res: HttpResponse<IRegistreAchat>) => {
          if (res.body) {
            this.registreAchat = res.body;
            this.operation.montant = this.registreAchat.montantRestant;
            this.registreAchat.operation = this.operation;
            // Observation
            let obs = '';
            const numfact = this.registreAchat.referenceFacture;
            if (numfact) {
              obs = obs.concat('PAIEMENT DE LA FACTURE N° ', numfact).trim();
              this.operation.observation = obs;
            }
            console.log(' RG ================= ', this.registreAchat);
            console.log(' OP ================= ', this.operation);
          }
        },
        (res: HttpErrorResponse) => {
          console.log(' HttpErrorResponse ================= ', res.message);
        }
      );
    }
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    console.log(' 1 ================= ', this.registreAchat);
    console.log(' 2 ================= ', this.operation);
    if (this.registreAchat && this.operation.moyenPaiementId !== undefined) {
      this.isSaving = true;
      // this.operation.dateOperation = moment(this.dateOperation, DATE_TIME_FORMAT);

      this.operation.userInsert = this.id_user_connect;
      this.operation.structureId = this.id_structure_connect;
      this.registreAchat.operation = this.operation;
      this.subscribeToSaveResponse(this.registreAchatService.paiement(this.registreAchat));
    }
  }

  getJournal(caisseOrBank: ICaisseOrBank): void {
    console.log('this.caisseOrBank ================= ', caisseOrBank);

    if (caisseOrBank !== null) {
      this.operation.moyenPaiementId = caisseOrBank.id;
      const journal: IJournal = {
        id: caisseOrBank.journalId,
      };
      this.operation.journal = journal;
      this.operation.typeMoyenPaiementSelected = caisseOrBank.typeMoyenPaiement;
    }
  }

  getComptesByNatureOperation(natureOperation: INatureOperation): void {
    console.log('  ---------------------- nature operation -------------------------', natureOperation);
    this.operation.typeMoyenPaiement = natureOperation.typeMoyenPaiement;
    this.operation.sousComptePrinc = natureOperation.comptePrincipal;
    this.operation.sousCompteSecond = natureOperation.compteSecondaire;

    /* this.journalService.findByTypeMoyenPaiement(natureOperation.typeMoyenPaiement.id).subscribe(
            (res: HttpResponse<IJournal>) => {
                this.operation.journal = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );*/
    if (natureOperation?.typeMoyenPaiement?.code && this.id_structure_connect) {
      switch (natureOperation.typeMoyenPaiement.code) {
        case 'C': {
          console.log('   --------------C-----------');

          this.caisseService.queryCaisseStructConnect(this.id_structure_connect).subscribe(
            (res: HttpResponse<ICompteBancaire[]>) => {
              if (res.body) {
                this.caisses = res.body;
                console.log(' ###################  ', this.caisses);
              }
            },
            (res: HttpErrorResponse) => this.onError(res.message)
          );
          break;
        }
        case 'B': {
          console.log('   --------------B-----------');
          this.comptebancaireService.getCompteBancaireByStructure(this.id_structure_connect).subscribe(
            (res: HttpResponse<ICompteBancaire[]>) => {
              if (res.body) {
                this.comptesbancaire = res.body;
              }
            },
            (res: HttpErrorResponse) => this.onError(res.message)
          );

          break;
        }
        case 'BC': {
          console.log('   --------------BC-----------');
          this.caisseOrBanks = [];
          this.caisseService.queryCaisseStructConnect(this.id_structure_connect).subscribe(
            (res: HttpResponse<ICaisse[]>) => {
              if (res.body) {
                for (const caiss of res.body) {
                  if (caiss?.compte?.id) {
                    const caisseOrBank = new CaisseOrBank();
                    caisseOrBank.id = caiss.id;
                    caisseOrBank.libelle = caiss.denomination;
                    caisseOrBank.typeMoyenPaiement = 'CAISSE';
                    // JOURNAL CAISSE
                    this.journalService.findByCompte(caiss.compte.id, this.id_structure_connect!).subscribe(
                      (resCompte: HttpResponse<IJournal>) => {
                        if (resCompte.body) {
                          caisseOrBank.journalId = resCompte.body.id;
                          this.operation.journal = resCompte.body;
                        }
                      },
                      (resCompte: HttpErrorResponse) => this.onError(resCompte.message)
                    );
                    if (this.caisseOrBanks) {
                      this.caisseOrBanks.push(caisseOrBank);
                    }
                  }
                }

                console.log(' ###################  ', this.caisses);
              }
            },
            (res: HttpErrorResponse) => this.onError(res.message)
          );

          this.comptebancaireService.getCompteBancaireByStructure(this.id_structure_connect).subscribe(
            (res: HttpResponse<ICompteBancaire[]>) => {
              if (res.body) {
                for (const bank of res.body) {
                  if (bank?.compte?.id) {
                    const caisseOrBank = new CaisseOrBank();
                    caisseOrBank.id = bank.id;
                    caisseOrBank.libelle = bank.intituleCompte;
                    caisseOrBank.typeMoyenPaiement = 'BANQUE';

                    // JOURNAL BANQUE
                    this.journalService.findByCompte(bank.compte.id, this.id_structure_connect!).subscribe(
                      (resCompte: HttpResponse<IJournal>) => {
                        if (resCompte.body) {
                          caisseOrBank.journalId = resCompte.body.id;
                          this.operation.journal = resCompte.body;
                        }
                      },
                      (resCompte: HttpErrorResponse) => this.onError(resCompte.message)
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

          break;
        }
        default: {
          // statements;
          break;
        }
      }
    }
  }

  DateHeureInsert(): void {
    // const dateFormat = 'yyyy-MM-dd';
    const fromDate: Date = new Date();

    const dateHeureInsert = this.datePipe.transform(fromDate, 'yyyy-MM-dd');
    if (dateHeureInsert !== null) {
      this.dateHeureInsert = dateHeureInsert;
    }
  }

  close(): void {
    this.clickevent.emit('closed');
    this.activeModal.dismiss('Succès');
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

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IRegistreAchat>>): void {
    result.subscribe(
      (res: HttpResponse<IRegistreAchat>) => {
        this.onSaveSuccess();
        console.log('', res);
      },
      (res: HttpErrorResponse) => {
        console.log(' ERORR .............', res);
        this.onSaveError();
      }
    );
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    /*    this.eventManager.broadcast({
            name: 'registreAchatListModification',
            content: 'Upda an registreAchat'
        });*/
    this.clickevent.emit('success ajout');
    this.activeModal.dismiss('Succès');
  }

  protected onSaveError(): void {
    this.isSaving = false;
    this.clickevent.emit('echec ajout');
    this.activeModal.dismiss('echec');
  }

  protected onError(errorMessage: string): void {
    // this.jhiAlertService.error(errorMessage, null, null);
    console.log(' errorMessage .............', errorMessage);
  }
}

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { ITEMS_PER_PAGE } from '../../../config/pagination.constants';
import { Observable, Subject, Subscription } from 'rxjs';
import { StateStorageService } from '../../../core/auth/state-storage.service';
import { JhiParseLinks, JhiAlertService, JhiEventManager } from 'ng-jhipster';
import { AccountService } from '../../../core/auth/account.service';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { EtatFactureGlobale } from 'app/shared/enumeration/etat-facture-globale.enum';
import { IBeneficiaire } from '../../beneficiaire/beneficiaire.model';
import { TraitementFactGService } from '../service/traitement-fact-g.service';
import * as dayjs from 'dayjs';
import { NgbModalRef, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2';
import { IMotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';
import { IFactureGlobaleRejet, FactureGlobaleRejet } from '../../../shared/model/facture-globale-rejet.model';
import { FactureGlobaleRejetDialogComponent } from '../facture-globale-rejet-dialog.component';
import { FactureIndividuelleRejetDialogComponent } from '../facture-individuelle-rejet-dialog.component';
import { ITraitementFacture, TraitementFacture } from 'app/shared/model/traitement-facture.model';
import { FactureIndividuelService } from '../facture-individuel.service';
import { FactureIndividuelTraitementDialogComponent } from '../facture-individuel-traitement-dialog.component';
import { DetailFactureGlobalService } from '../detail-facture-global.service';
import { ConfirmationDialogService } from 'app/confirmation-dialog/confirmation-dialog.service';
import { IUserInfos } from 'app/shared/model/userInfos';

@Component({
  selector: 'jhi-traitement-fact-g-detail',
  templateUrl: './traitement-fact-g-detail.component.html',
  styleUrls: ['./facture-globale.scss'],
})
export class TraitementFactGDetailComponent implements OnInit {
  factureGlobale!: IFactureGlobale;
  factureIndividuels!: IFactureIndividuel[];
  factureGlobaleRejet!: IFactureGlobaleRejet;
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page: any;
  predicate!: string;
  ascending!: boolean;
  typeMessage?: string;
  previousPage: any;
  ngbPaginationPage = 1;

  reverse: any;
  allItemsSelected = false;
  nbreService!: string;
  firstPagin = 0;
  _success = new Subject<string>();
  isSaving = false;
  error: any;
  success: any;
  eventSubscriber!: Subscription;
  routeData: any;
  links: any;
  queryCount: any;

  userInfo?: IUserInfos;
  codeRoleMetier?: string;

  isRejected = false;
  ngbModalRef!: NgbModalRef | null;

  traitementFactures?: ITraitementFacture[] | null;

  personnePhysiqueId?: number;
  beneficiaire?: IBeneficiaire | null;
  motifRejet!: IMotifRejetFacture;
  commentaire: any;

  constructor(
    protected factureGlobaleService: TraitementFactGService,
    protected detailFactureGlobalService: DetailFactureGlobalService,
    protected factureIndividuelService: FactureIndividuelService,
    protected activatedRoute: ActivatedRoute,
    private stateStorageService: StateStorageService,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    protected confirmationDialogService: ConfirmationDialogService,
    // protected factureGlobaleRejetService: FactureGlobaleRejetService,
    protected eventManager: JhiEventManager,
    protected modalService: NgbModal,
    protected router: Router
  ) {}

  ngOnInit(): void {
    this.userInfo = this.stateStorageService.getUserInfos();
    this.codeRoleMetier = this.userInfo.codeRoleMetier;
    this.activatedRoute.data.subscribe(({ factureGlobale }) => {
      this.factureGlobale = factureGlobale;
      if (
        this.factureGlobale.etat?.trim().toUpperCase() === EtatFactureGlobale.RECEPTIONNE ||
        this.factureGlobale.etat?.trim().toUpperCase() === EtatFactureGlobale.SAISIE
      ) {
        this.isSaving = false;
      }
    });
    this.loadPage();
  }
  previousState(): void {
    window.history.back();
  }

  // confirmationTraitementFactureGlobale(factureGlobaleId: any): void {
  //    if(confirm("Etes vous sur de bien vouloir accepter cette facture globale ... ? ")) {
  //    //console.log("Implement dfactureGlobaleId here",factureGlobaleId);
  //    this.isSaving = true;
  //               //ACCEPTATION FACTURE GLOBALE
  //               this.traiterFactureIndividuels(factureGlobaleId);
  //   }

  //   Swal.fire({
  //     title: 'Confirmation ',
  //     text: 'validation facture Globale',
  //     showCancelButton: true,
  //     confirmButtonText: `Confirmer`,
  //     confirmButtonColor: `#5cb85c`,
  //     cancelButtonText: `Annuler`,
  //     cancelButtonColor: `#dc3545`,
  //   }).then(result => {
  //     /* Read more about isConfirmed, isDenied below */
  //     if (result.isConfirmed) {
  //       // Swal.fire('Saved!', '', 'success')
  //       //ACCEPTATION FACTURE GLOBALE
  //       this.traiterFactureIndividuels(factureGlobaleId);
  //     }
  //   });
  // }

  confirmationTraitementFactureGlobale(factureGlobaleId: number): void {
    let msg: string;
    this.detailFactureGlobalService.queryNbreFactureRejete(factureGlobaleId).subscribe(
      (res: HttpResponse<number>) => {
        if (res.body && res.body > 0) {
          if (res.body === 1) {
            msg = 'Attention vous avez une facture rejetée ';
          } else {
            //  msg = 'Attention vous avez ' + res.body + ' factures rejetées ';
            msg = 'Attention vous avez des factures rejetées ';
          }
        }
        this.confirmationDialogService
          .confirm('Confirmation acceptation facture globale..', 'Etes vous sur de bien vouloir accepter cette facture globale ... ?')
          .then(confirmed => {
            if (confirmed) {
              if (res.body && res.body > 0) {
                this.confirmationDialogService
                  .confirm('Confirmation acceptation facture globale', msg)
                  .then(confirmed1 => {
                    if (confirmed1) {
                      this.isSaving = true;
                      //ACCEPTATION FACTURE GLOBALE
                      this.traiterFactureIndividuels(factureGlobaleId);
                    }
                  })
                  .catch(() => console.log('Vous avez fermé la boite de dialog en cliquant sur ESC ou en cliquant or de la boite !'));
              } else {
                this.isSaving = true;
                //ACCEPTATION FACTURE GLOBALE
                this.traiterFactureIndividuels(factureGlobaleId);
              }
            }
          })
          .catch(() => console.log('Vous avez fermé la boite de dialog en cliquant sur ESC ou en cliquant or de la boite !'));
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  traiterFactureIndividuels(factureGlobaleId: number): void {
    this.factureGlobaleService.find(factureGlobaleId).subscribe(
      (res: HttpResponse<IFactureGlobale>) => {
        if (res.body) {
          this.factureGlobale = res.body;
          this.factureGlobale.etat = EtatFactureGlobale.ACCEPTE;
          this.factureGlobale.updateDate = dayjs(new Date());
          this.factureGlobale.listFacturesIndivs = this.factureIndividuels;
          this.factureGlobaleService.traitement(this.factureGlobale).subscribe(
            (res1: HttpResponse<IFactureGlobale>) => {
              this.isSaving = true;
              this.isRejected = true;
              this.onSuccess('Facture globale traitée !');
              this.previousState();
              console.log(' isSaving :::::::2::::::::', this.isSaving);
              console.log(' isRejected :::::::2::::::::', this.isRejected);
            },
            (res1: HttpErrorResponse) => {
              this.onError('Impossible de traiter cette facture globale !');
            }
          );
        }
      },
      (res: HttpErrorResponse) => {
        this.onError(res.message);
      }
    );
  }

  rejeterFactureGlobales(factureGlobaleId: number): void {
    this.factureGlobaleService.find(factureGlobaleId).subscribe(
      (res: HttpResponse<IFactureGlobale>) => {
        if (res.body) {
          this.factureGlobale = res.body;
          this.factureGlobale.etat = EtatFactureGlobale.REJETE;
          this.factureGlobale.updateDate = dayjs(new Date());
          this.factureGlobale.listFacturesIndivs = this.factureIndividuels;

          console.log(' FACTURE INDIVIDUELS :::::::::::::::', this.factureGlobale.listFacturesIndivs);
          this.factureGlobaleService.traitement(this.factureGlobale).subscribe(
            (res1: HttpResponse<IFactureGlobale>) => {
              this.isSaving = true;
              this.isRejected = true;
              //ENREGISTREMENT LIGNE FACTURE GLOBAL REJET
              this.factureGlobaleRejet = new FactureGlobaleRejet();
              console.log(' factureGlobale ::::::::1:::::::', this.factureGlobale);
              console.log(' motifRejet :::::::1::::::::', this.motifRejet);
              this.factureGlobaleRejet.factureGlobale = this.factureGlobale;
              this.factureGlobaleRejet.motifRejetFacture = this.motifRejet;
              this.factureGlobaleRejet.commentaire = this.commentaire;
              console.log(' this.factureGlobaleRejet', this.factureGlobaleRejet);
              this.subscribeToSaveResponse(this.factureGlobaleService.createRejet(this.factureGlobaleRejet));
            },
            (res1: HttpErrorResponse) => {
              this.onError('Impossible de rejeter cette facture globale !');
            }
          );
        }
      },
      (res: HttpErrorResponse) => {
        this.onError(res.message);
      }
    );
  }

  testIsSavingTraitement(): void {
    this.isSaving = false;
    this.isRejected = true;
    this.factureIndividuels.forEach(fct => {
      if (!fct.isAccepted) {
        this.isSaving = true;
        this.isRejected = false;
      }
    });
  }

  dialogRejetFactureGlobale(factureGlobaleId: any): void {
    this.ngbModalRef = this.modalService.open(FactureGlobaleRejetDialogComponent as Component, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });
    //  this.ngbModalRef.componentInstance.factureIndividuelId = factureIndividuelId;
    this.ngbModalRef.componentInstance.factureGlobale = this.factureGlobale;

    this.ngbModalRef.componentInstance.clickevent.subscribe((emit: string) => {
      if (emit === 'valider') {
        this.motifRejet = this.ngbModalRef?.componentInstance.motifRejet;
        this.commentaire = this.ngbModalRef?.componentInstance.commentaire;
        // console.log('JE VALIDE ' + this.motifRejet + '  ' + this.motifRejet);
        this.isSaving = true;
        //REJET FACTURE GLOBALE
        this.rejeterFactureGlobales(factureGlobaleId);
      } else {
        console.log('J ANNULE');
      }
    });

    this.ngbModalRef;
  }

  receptionnerFactureGlobale(id: number): void {
    console.log('id', id);
    this.factureGlobaleService.find(id).subscribe(
      (res: HttpResponse<IFactureGlobale>) => {
        //console.log("res.body",res.body)
        if (res.body) {
          this.factureGlobale = res.body;
          this.factureGlobale.etat = EtatFactureGlobale.RECEPTIONNE;
          // this.factureGlobale.dateReception = moment(new Date());
          //this.factureGlobale.updateDate = moment(new Date());
          this.factureGlobaleService.update(this.factureGlobale).subscribe(
            (res1: HttpResponse<IFactureGlobale>) => {
              this.onSuccess('Facture globale receptionnée !');
              this.isSaving = true;
            },
            (res1: HttpErrorResponse) => {
              this.onError('Impossible de receptionner cette facture globale !');
            }
          );
        }
      },
      (res: HttpErrorResponse) => {
        this.onError(res.message);
      }
    );
  }

  /* loadAll(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    console.log("dans le load")
  this.factureIndividuelService
      .getFactureIndivsByFactureGlobale({
          factureGlobaleId: this.factureGlobale?.id,
          page: this.page - 1,
          size: this.itemsPerPage,
          sort: this.sort()
      })
      .subscribe(
         /* (res: HttpResponse<IFactureIndividuel[]>)
           => this.paginateFactureIndividuels(res.body, res.headers),
          (res: HttpErrorResponse) => this.onError(res.message)*/
  /*  );
} */

  loadPage(page?: number): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.factureGlobaleService
      .getFactureIndivsByFactureGlobale({
        factureGlobaleId: this.factureGlobale?.id,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        // sort: this.sort(),
      })
      .subscribe((res: HttpResponse<IFactureIndividuel[]>) => {
        console.log('res', res);
        this.isLoading = false;
        if (res.body) {
          this.factureIndividuels = res.body;
          console.log('resoooooooooooooooooo', this.factureIndividuels.length);
          for (let i = 0; i < this.factureIndividuels.length; i++) {
            this.personnePhysiqueId = this.factureIndividuels[i].personnePhysiqueId;
            //  console.log("this.factureIndividuels [i]",[i],this.factureIndividuels[i]?.personnePhysiqueId)
            console.log('(this.personnePhysiqueId', this.personnePhysiqueId);
            if (this.personnePhysiqueId) {
              this.factureGlobaleService.findBen(this.personnePhysiqueId).subscribe((resben: HttpResponse<IBeneficiaire>) => {
                this.beneficiaire = resben.body;
                console.log('  this.Beneficiaires', this.beneficiaire);
              });
            }
          }
        }
        // this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
      });
  }

  /* transition(): void {
  this.router.navigate(['/facture-individuel'], {
      queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
      }
  });
 // this.loadAll();
} */

  /* sort(): any {
    const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }*/

  confirmationReceptionFactureGlobale(factureGlobaleId: any): void {
    // console.log("test confirmation",factureGlobaleId)
    // this.confirmationDialogService
    //   .confirm('Confirmation reception facture globale..', 'Etes vous sur de bien vouloir receptionner cette facture globale ... ?')
    //   .then(confirmed => {
    //       if (confirmed) {
    //RECEPTIONNER FACTURE GLOBALE
    this.receptionnerFactureGlobale(factureGlobaleId);
    //  }
    //  })
    /* .catch(() =>
            console.log('Vous avez fermé la boite de dialog en cliquant sur ESC ou en cliquant or de la boite !')
        );*/
  }

  updateFactureIndiv(factureIndividuel: IFactureIndividuel): void {
    //console.log('factureIndividuel', factureIndividuel);
    this.ngbModalRef = this.modalService.open(FactureIndividuelleRejetDialogComponent as Component, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });
    //  this.ngbModalRef.componentInstance.factureIndividuelId = factureIndividuelId;
    this.ngbModalRef.componentInstance.factureIndividuel = factureIndividuel;

    this.ngbModalRef.componentInstance.clickevent.subscribe((emit: string) => {
      if (emit === 'valider') {
        this.motifRejet = this.ngbModalRef?.componentInstance.motifRejet;
        this.commentaire = this.ngbModalRef?.componentInstance.commentaire;
        // console.log('JE VALIDE ' + this.motifRejet + '  ' + this.motifRejet);
        this.isSaving = true;
        // this.rejeterFactureIndividuelle(factureIndividuel);
        const traitementFacture = new TraitementFacture();
        if (this.motifRejet !== undefined) {
          traitementFacture.motif = this.motifRejet.libelle;
        }

        traitementFacture.commentaire = this.commentaire;
        traitementFacture.assureId = factureIndividuel.personnePhysiqueId;
        traitementFacture.assureurId = factureIndividuel.assureurId;

        traitementFacture.etatTraitement = factureIndividuel.etat;
        traitementFacture.factureGlobale = this.factureGlobale;
        traitementFacture.factureIndividuel = factureIndividuel;

        traitementFacture.montant = factureIndividuel.montant;

        traitementFacture.prestataireId = factureIndividuel.prestataireId;
        traitementFacture.serviceTraitant = factureIndividuel.serviceTraitant;
        traitementFacture.ticketModerateur = factureIndividuel.ticketModerateur;
        traitementFacture.tiersPayant = factureIndividuel.tiersPayant;
        traitementFacture.userId = factureIndividuel.insertUserId;
        factureIndividuel.isEditied = false;
        this.factureGlobaleService.create(traitementFacture).subscribe(
          (res: HttpResponse<ITraitementFacture>) => {
            factureIndividuel.etat = res.body?.factureIndividuel?.etat;
            this.factureGlobale.montant = res.body?.factureGlobale?.montant;
            this.factureGlobale.ticketModerateur = res.body?.factureGlobale?.ticketModerateur;
            this.factureGlobale.tiersPayant = res.body?.factureGlobale?.tiersPayant;
            this.onSuccess('La facture individuelle a été modifiée! ');
          },
          (res: HttpErrorResponse) => {
            this.onError('Echec de la modification de la Facture individuelle! ');
          }
        );
      } else {
        console.log('J ANNULE');
      }
    });

    this.ngbModalRef;
  }

  historiqueFactureIndividuel(factureIndividuelId: number): void {
    // console.log("factureIndividuelId",factureIndividuelId)
    this.factureIndividuelService.getTraitementsByFactureIndividuel(factureIndividuelId).subscribe(
      (res: HttpResponse<ITraitementFacture[]>) => {
        this.traitementFactures = res.body;
        console.log(' :::::::::::::::::::::::::::::: ', this.traitementFactures);
        console.log(' :::::::::::::::::::::::::::::: ', this.traitementFactures?.length);
        if (this.traitementFactures?.length) {
          this.dialogHistorique(this.traitementFactures);
        } else {
          this.onError("Aucune modification n'a été éffectuée sur cette facture.");
        }
      },

      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  dialogHistorique(traitementFactures: ITraitementFacture[]): void {
    console.log('traitementFactures', traitementFactures);
    this.ngbModalRef = this.modalService.open(FactureIndividuelTraitementDialogComponent as Component, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });
    //  this.ngbModalRef.componentInstance.factureIndividuelId = factureIndividuelId;
    this.ngbModalRef.componentInstance.traitementFactures = traitementFactures;
    this.ngbModalRef.result.then(
      result => {
        this.ngbModalRef = null;
      },
      reason => {
        this.ngbModalRef = null;
      }
    );

    this.ngbModalRef;
  }

  /*confirmationTraitementFactureGlobale(factureGlobaleId: number) {
    let msg: string;
    this.detailFactureGlobalService.queryNbreFactureRejete(factureGlobaleId).subscribe(
        (res: HttpResponse<number>) => {
            if (res.body > 0) {
                if (res.body === 1) {
                    msg = 'Attention vous avez une facture rejetée ';
                } else {
                    msg = 'Attention vous avez ' + res.body + ' factures rejetées ';
                }
            }
            this.confirmationDialogService
                .confirm(
                    'Confirmation acceptation facture globale..',
                    'Etes vous sur de bien vouloir accepter cette facture globale ... ?',
                    false
                )
                .then(confirmed => {
                    if (confirmed) {
                        if (res.body > 0) {
                            this.confirmationDialogService
                                .confirm('Confirmation acceptation facture globale', msg, true)
                                .then(confirmed => {
                                    if (confirmed) {
                                        this.isSaving = true;
                                        //ACCEPTATION FACTURE GLOBALE
                                        this.traiterFactureIndividuels(factureGlobaleId);
                                    }
                                })
                                .catch(() =>
                                    console.log(
                                        'Vous avez fermé la boite de dialog en cliquant sur ESC ou en cliquant or de la boite !'
                                    )
                                );
                        } else {
                            this.isSaving = true;
                            //ACCEPTATION FACTURE GLOBALE
                            this.traiterFactureIndividuels(factureGlobaleId);
                        }
                    }
                })
                .catch(() => console.log('Vous avez fermé la boite de dialog en cliquant sur ESC ou en cliquant or de la boite !'));
        },
        (res: HttpErrorResponse) => this.onError(res.message)
    );
} */

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IFactureGlobaleRejet>>): void {
    result.subscribe(
      (res: HttpResponse<IFactureGlobaleRejet>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected paginateFactureIndividuels(data: IFactureIndividuel[], headers: HttpHeaders): void {
    //this.links = this.parseLinks.parse(headers.get('link'));
    // this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
    this.queryCount = this.totalItems;
    this.factureIndividuels = data;
  }
  protected onError(errorMessage: string): void {
    console.log('dans err', errorMessage);
    this.jhiAlertService.error(errorMessage, null);
  }

  protected onSuccess(successMessage: string): void {
    this.jhiAlertService.info(successMessage, null);
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.previousState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }
}

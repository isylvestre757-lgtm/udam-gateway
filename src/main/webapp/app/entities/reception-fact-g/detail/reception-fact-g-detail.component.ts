import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { ITEMS_PER_PAGE } from '../../../config/pagination.constants';
import { Subject, Subscription } from 'rxjs';
import { ReceptionFactGService } from '../service/reception-fact-g.service';
import { StateStorageService } from '../../../core/auth/state-storage.service';
import { JhiParseLinks, JhiAlertService } from 'ng-jhipster';
import { AccountService } from '../../../core/auth/account.service';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { EtatFactureGlobale } from 'app/shared/enumeration/etat-facture-globale.enum';
import { IBeneficiaire } from '../../beneficiaire/beneficiaire.model';
import Swal from 'sweetalert2';
import * as dayjs from 'dayjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { DetailFactureIndividuelComponent } from '../popup/detail-facture-individuel';
import { IUserInfos } from 'app/shared/model/userInfos';

@Component({
  selector: 'jhi-reception-fact-g-detail',
  templateUrl: './reception-fact-g-detail.component.html',
  styleUrls: ['./facture-globale.scss'],
})
export class ReceptionFactGDetailComponent implements OnInit {
  factureGlobale!: IFactureGlobale;
  factureIndividuels!: IFactureIndividuel[];

  isLoading = false;
  userInfo?: IUserInfos;
  codeRoleMetier?: string;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page: any;
  predicate!: string;
  ascending!: boolean;
  typeMessage?: string;
  previousPage: any;
  reverse: any;
  allItemsSelected = false;
  nbreService!: string;
  firstPagin = 0;
  _success = new Subject<string>();
  isSaving = true;
  error: any;
  success: any;
  eventSubscriber!: Subscription;
  routeData: any;
  links: any;
  queryCount: any;

  personnePhysiqueId?: number;
  beneficiaire?: IBeneficiaire | null;

  modalRef?: NgbModalRef;

  constructor(
    protected factureGlobaleService: ReceptionFactGService,
    protected activatedRoute: ActivatedRoute,
    private stateStorageService: StateStorageService,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    protected modalService: NgbModal,
    protected router: Router // protected confirmationDialogService: ConfirmationDialogService
  ) {}

  ngOnInit(): void {
    this.userInfo = this.stateStorageService.getUserInfos();
    this.codeRoleMetier = this.userInfo.codeRoleMetier;

    this.activatedRoute.data.subscribe(({ factureGlobale }) => {
      this.factureGlobale = factureGlobale;
      if (this.factureGlobale.etat === EtatFactureGlobale.ENVOYEAUSR || this.factureGlobale.etat === EtatFactureGlobale.ENVOYE) {
        this.isSaving = false;
      }
    });
    this.loadPage();
  }

  previousState(): void {
    window.history.back();
  }

  receptionnerFactureGlobale(id: number): void {
    console.log('id', id);
    this.factureGlobaleService.find(id).subscribe(
      (res: HttpResponse<IFactureGlobale>) => {
        // console.log("res.body",res.body)
        if (res.body) {
          this.factureGlobale = res.body;
          this.factureGlobale.etat = EtatFactureGlobale.RECEPTIONNE;
          this.factureGlobale.dateReception = dayjs(new Date());
          this.factureGlobale.updateDate = dayjs(new Date());
          this.factureGlobaleService.update(this.factureGlobale).subscribe(
            (res1: HttpResponse<IFactureGlobale>) => {
              this.onSuccess('Facture globale receptionnée !');
              this.isSaving = true;
              this.previousState();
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

  showDetailFactureInd(fact: IFactureIndividuel): void {
    this.modalRef = this.modalService.open(DetailFactureIndividuelComponent, {
      size: 'lg',
      centered: true,
    });

    const contentComponentInstance = this.modalRef.componentInstance;
    contentComponentInstance.facture = fact;

    this.modalRef.componentInstance.clickevent.subscribe();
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
          // console.log('resoooooooooooooooooo', this.factureIndividuels.length);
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

  /**
   * Get the confirm button for the currently active sweetalert
   * @return {Promise} Rejects if no sweetalert on screen, resolves the confirm button DOM element if a sweetalert is currently active
   */

  confirmationReceptionFactureGlobale(factureGlobaleId: any): void {
    Swal.fire({
      title: 'Confirmation ',
      text: 'reception facture Globale',
      showCancelButton: true,
      confirmButtonText: `Confirmer`,
      confirmButtonColor: `#5cb85c`,
      cancelButtonText: `Annuler`,
      cancelButtonColor: `#dc3545`,
    }).then(result => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        // Swal.fire('Saved!', '', 'success')
        //  RECEPTIONNER FACTURE GLOBALE
        this.receptionnerFactureGlobale(factureGlobaleId);
      }
    });
  }

  protected paginateFactureIndividuels(data: IFactureIndividuel[], headers: HttpHeaders): void {
    //this.links = this.parseLinks.parse(headers.get('link'));
    // this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
    this.queryCount = this.totalItems;
    this.factureIndividuels = data;
  }
  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null, '');
  }

  protected onSuccess(successMessage: string): void {
    this.jhiAlertService.info(successMessage, null, '');
  }
}

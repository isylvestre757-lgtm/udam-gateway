import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { IFactureIndividuel } from '../../../shared/model/facture-individuel.model';
import { Subscription } from 'rxjs';
import { FactGTraiteesService } from '../service/fact-g-traitees.service';
import { StateStorageService } from '../../../core/auth/state-storage.service';
import { JhiParseLinks, JhiAlertService, JhiEventManager } from 'ng-jhipster';
import { AccountService } from '../../../core/auth/account.service';
import { ITEMS_PER_PAGE } from '../../../config/pagination.constants';
import { EtatFactureGlobale } from 'app/shared/enumeration/etat-facture-globale.enum';
import { HttpHeaders, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { IBeneficiaire } from '../../beneficiaire/beneficiaire.model';
import { IFactureGlobaleRejet } from '../../../shared/model/facture-globale-rejet.model';
import { FactureGlobaleRejetService } from 'app/entities/traitement-fact-g/facture-globale-rejet.service';

@Component({
  selector: 'jhi-fact-g-traitees-detail',
  templateUrl: './fact-g-traitees-detail.component.html',
  styleUrls: ['./facture-globale.scss'],
})
export class FactGTraiteesDetailComponent implements OnInit {
  factureGlobale!: IFactureGlobale;
  factureIndividuels!: IFactureIndividuel[];
  factureGlobaleRejet!: IFactureGlobaleRejet;

  error: any;
  success: any;
  eventSubscriber!: Subscription;
  routeData: any;
  links: any;
  totalItems: any;
  queryCount: any;
  itemsPerPage: any;
  page: any;
  predicate: any;
  previousPage: any;
  reverse: any;
  isLoading = false;
  personnePhysiqueId?: number;
  beneficiaire?: IBeneficiaire | null;

  isSaving = true;
  constructor(
    protected factureGlobaleService: FactGTraiteesService,
    protected factureGlobaleRejetService: FactureGlobaleRejetService,
    protected activatedRoute: ActivatedRoute,
    private stateStorageService: StateStorageService,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    protected router: Router,
    protected eventManager: JhiEventManager
  ) {
    this.itemsPerPage = ITEMS_PER_PAGE;
    this.routeData = this.activatedRoute.data.subscribe(data => {
      this.page = data.pagingParams.page;
      this.previousPage = data.pagingParams.page;
      this.reverse = data.pagingParams.ascending;
      this.predicate = data.pagingParams.predicate;
    });
  }

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ factureGlobale }) => {
      this.factureGlobale = factureGlobale;

      if (this.factureGlobale.etat === EtatFactureGlobale.ACCEPTE) {
        this.isSaving = false;
      }
    });

    this.loadPage();

    //SI FACTURE GLOBALE = REJETE -> RECHERCHER LE MOTIF DE REJET
    if (this.factureGlobale.etat === EtatFactureGlobale.REJETE) {
      //this.factureGlobaleRejet = new FactureGlobaleRejet();
      /*if (this.factureGlobale.id) {
        this.factureGlobaleRejetService.findByFactureGlobale(this.factureGlobale.id).subscribe(
          (res: HttpResponse<IFactureGlobaleRejet>) => {
            if (res.body) {

              this.factureGlobaleRejet = res.body;
              console.log("this.facrejet",this.factureGlobaleRejet)
            }
          },
          (res: HttpErrorResponse) => {
            this.jhiAlertService.error('Echec lors de la récupération du motif de rejet.', null);
          }
        );
        console.log('factureGlobaleRejet ', this.factureGlobaleRejet);
      }*/
    }
  }
  /* loadAll() {
      this.factureGlobaleService
          .getFactureIndivsByFactureGlobale({
              factureGlobaleId: this.factureGlobale.id,
              page: this.page - 1,
              size: this.itemsPerPage,
              sort: this.sort()
          })
          .subscribe(
              (res: HttpResponse<IFactureIndividuel[]>) => this.paginateFactureIndividuels(res.body, res.headers),
              (res: HttpErrorResponse) => this.onError(res.message)
          );
  }*/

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
        this.isLoading = false;
        if (res.body) {
          this.factureIndividuels = res.body;
          console.log('Facture innd', this.factureIndividuels);

          // console.log('resoooooooooooooooooo', this.factureIndividuels.length);
          for (let i = 0; i < this.factureIndividuels.length; i++) {
            this.personnePhysiqueId = this.factureIndividuels[i].personnePhysiqueId;
          }
        }
        // this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
      });
  }

  export(fd: IFactureGlobale): void {
    console.log(fd);
  }

  previousState(): void {
    window.history.back();
  }

  /* sort():any {
      const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
      if (this.predicate !== 'id') {
          result.push('id');
      }
      return result;
  }*/

  transition(): void {
    this.router.navigate(['/facture-individuel'], {
      queryParams: {
        page: this.page,
        size: this.itemsPerPage,
        //  sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
      },
    });
    this.loadPage();
  }

  clear(): void {
    this.page = 0;
    this.router.navigate([
      '/facture-individuel',
      {
        page: this.page,
        //   sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
      },
    ]);
    this.loadPage();
  }

  protected paginateFactureIndividuels(data: IFactureIndividuel[], headers: HttpHeaders): void {
    // this.links = this.parseLinks.parse(headers.get('link'));
    //  this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
    this.queryCount = this.totalItems;
    this.factureIndividuels = data;
  }

  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null);
  }

  protected onSuccess(successMessage: string): void {
    this.jhiAlertService.info(successMessage, null);
  }
}

import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ConventionService } from 'app/entities/convention/service/convention.service';
import { combineLatest, Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { ITypeBeneficiaireForfait } from 'app/entities/type-beneficiaire-forfait/type-beneficiaire-forfait.model';
import { TypeBeneficiaireForfaitService } from 'app/entities/type-beneficiaire-forfait/service/type-beneficiaire-forfait.service';
import { ICritereRechercheForfait } from 'app/shared/model/critere-recherche-forfait.model';
import { IForfait } from 'app/shared/model/forfait.model';

@Component({
  selector: 'jhi-type-beneficiaire-detail',
  templateUrl: './type-beneficiaire-detail.component.html',
})
export class TypeBeneficiaireDetailComponent implements OnInit {
  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;

  previousPage: any;
  reverse: any;
  allItemsSelected = false;
  nbreService!: string;
  firstPagin = 0;

  typeBeneficiaireForfaits?: ITypeBeneficiaireForfait[];

  typeBeneficiaire: ITypeBeneficiaire | null = null;

  constructor(
    protected router: Router,
    protected conventionService: ConventionService,
    protected activatedRoute: ActivatedRoute,
    protected typeBeneficiaireForfaitService: TypeBeneficiaireForfaitService,
    private stateStorageService: StateStorageService
  ) {}

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(5000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }
  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  loadPage(page?: number): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.typeBeneficiaireForfaitService
      .queryForfaitsByTypeBeneficiairesDetails({
        typeBeneficiaireId: this.typeBeneficiaire?.id,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        // size: 4,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<ITypeBeneficiaireForfait[]>) => {
          this.isLoading = false;
          // console.log("res.body",res.body)
          this.onSuccess(res.body, res.headers, pageToLoad);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  ngOnInit(): void {
    this.initMessage();
    this.activatedRoute.data.subscribe(({ typeBeneficiaire }) => {
      this.typeBeneficiaire = typeBeneficiaire;
      this.handleNavigation();
    });
  }

  previousState(): void {
    window.history.back();
  }

  protected sort(): string[] {
    const result = [this.predicate + ',' + (this.ascending ? 'asc' : 'desc')];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }

  protected handleNavigation(): void {
    combineLatest([this.activatedRoute.data, this.activatedRoute.queryParamMap]).subscribe(([data, params]) => {
      const page = params.get('page');
      const pageNumber = page !== null ? +page : 1;
      const defaultSort = 'id,asc';
      const sort = defaultSort.split(',');
      // const sort = (params.get('sort') ?? data['defaultSort']).split(',');
      const predicate = sort[0];
      const ascending = sort[1] === 'asc';
      if (pageNumber !== this.page || predicate !== this.predicate || ascending !== this.ascending) {
        this.predicate = predicate;
        this.ascending = ascending;
        this.loadPage(pageNumber);
      }
    });
  }

  protected onSuccess(data: ITypeBeneficiaireForfait[] | null, headers: HttpHeaders, page: number): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    this.typeBeneficiaireForfaits = data ?? [];

    // console.log("  this.typeBeneficiaireForfaits ",  this.typeBeneficiaireForfaits )

    const idServices = [];

    for (const typeBeneficiaireForfait of this.typeBeneficiaireForfaits) {
      if (typeBeneficiaireForfait?.forfaitId) {
        idServices?.push(typeBeneficiaireForfait?.forfaitId);
        // console.log("   idServices ",    idServices )
      }
    }
    const criteres: ICritereRechercheForfait = {
      forfaitIds: idServices,
    };
    console.log('criteres', criteres);
    this.conventionService.infosForfaits(criteres).subscribe((res: HttpResponse<IForfait[]>) => {
      console.log('res.bodyres.body', res.body);
      if (res.body !== null) {
        if (res.body !== undefined && res.body !== null && this.typeBeneficiaireForfaits) {
          for (const typeBeneficiaireForfait of this.typeBeneficiaireForfaits) {
            for (const Forfait of res.body) {
              if (Forfait.id === typeBeneficiaireForfait?.forfaitId) {
                typeBeneficiaireForfait.code = Forfait.code;
                typeBeneficiaireForfait.libelleForfait = Forfait.libelle;
                typeBeneficiaireForfait.montant = Forfait.montant;
                typeBeneficiaireForfait.taux = Forfait.taux;
                typeBeneficiaireForfait.ticketModerateur = Forfait.ticketModerateur;
                typeBeneficiaireForfait.tiersPayant = Forfait.tiersPayant;
              }
            }
          }
        }
      }
    });

    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
}

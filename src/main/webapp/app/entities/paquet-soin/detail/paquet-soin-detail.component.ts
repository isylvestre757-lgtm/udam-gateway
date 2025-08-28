import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ConventionService } from 'app/entities/convention/service/convention.service';
import { IPaquetSoinUnitePrestation } from 'app/entities/paquet-soin-service-offert/paquet-soin-unite-prestation.model';
import { PaquetSoinUnitePrestationService } from 'app/entities/paquet-soin-service-offert/service/paquet-soin-unite-prestation.service';
import { ICritereRechercheUnitePrestation } from 'app/shared/model/critere-recherche-unite-prestation.model';
import { IUnitePrestation } from 'app/shared/model/unite-prestation.model';
import { combineLatest, Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

import { IPaquetSoin } from '../paquet-soin.model';

@Component({
  selector: 'jhi-paquet-soin-detail',
  templateUrl: './paquet-soin-detail.component.html',
})
export class PaquetSoinDetailComponent implements OnInit {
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

  paquetSoinUnitePrestations?: IPaquetSoinUnitePrestation[];

  paquetSoin: IPaquetSoin | null = null;

  constructor(
    protected router: Router,
    protected conventionService: ConventionService,
    protected activatedRoute: ActivatedRoute,
    protected paquetSoinUnitePrestationService: PaquetSoinUnitePrestationService,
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
    this.paquetSoinUnitePrestationService
      .queryUnitePrestationsByPaquetSoinsDetails({
        paquetSoinId: this.paquetSoin?.id,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        // size: 4,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IPaquetSoinUnitePrestation[]>) => {
          this.isLoading = false;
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
    this.activatedRoute.data.subscribe(({ paquetSoin }) => {
      this.paquetSoin = paquetSoin;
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

  protected onSuccess(data: IPaquetSoinUnitePrestation[] | null, headers: HttpHeaders, page: number): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    this.paquetSoinUnitePrestations = data ?? [];
    const idUnites = [];

    for (const paquetSoinUnitePrestation of this.paquetSoinUnitePrestations) {
      if (paquetSoinUnitePrestation?.uniteId) {
        idUnites?.push(paquetSoinUnitePrestation?.uniteId);
      }
    }
    const criteres: ICritereRechercheUnitePrestation = {
      unitePrestationIds: idUnites,
    };
    this.conventionService.infosUnites(criteres).subscribe((res: HttpResponse<IUnitePrestation[]>) => {
      if (res.body !== null) {
        if (res.body !== undefined && res.body !== null && this.paquetSoinUnitePrestations) {
          for (const paquetSoinUnitePrestation of this.paquetSoinUnitePrestations) {
            for (const servOffert of res.body) {
              if (servOffert.id === paquetSoinUnitePrestation?.uniteId) {
                paquetSoinUnitePrestation.code = servOffert.code;
                paquetSoinUnitePrestation.libelleUnite = servOffert.unite;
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

import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, Subject, combineLatest } from 'rxjs';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IExclusionService } from '../exclusion-service.model';
import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { ITypeService } from 'app/shared/model/type-service.model';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ExclusionServiceService } from '../service/exclusion-service.service';
import { AccountService } from 'app/core/auth/account.service';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { NgbAlert, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'jhi-exclusion-service',
  templateUrl: './exclusion-service-list-exclus.component.html',
  styleUrls: ['../list/exclusion-service.component.scss'],
})
export class ExclusionServiceListExclusComponent implements OnInit {
  currentAccount: any;
  gestionnaire?: IStructure;
  typeAssureur?: ITypeStructure;
  exclusionService?: IExclusionService;
  exclusionServices?: IExclusionService[];
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  previousPage: any;
  reverse: any;
  serviceOffertsAll?: IServiceOffert[];
  serviceOffertsExclus?: IExclusionService[];
  isSaving?: boolean;
  typeService?: ITypeService;
  firstPagin = 0;
  typeStructures?: IStructureTypeStructure[] = [];
  typeStructure!: IStructureTypeStructure;

  filtrer: any;
  eventManager: any;
  typeStructureId?: number;

  successMessage = '';
  typeMessage?: string;
  modalRef?: NgbModalRef;
  _success = new Subject<string>();

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;

  constructor(
    private stateStorageService: StateStorageService,
    protected exclusionServiceService: ExclusionServiceService,
    protected accountService: AccountService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router
  ) {
    this.itemsPerPage = ITEMS_PER_PAGE;
    this.routeData = this.activatedRoute.data.subscribe(data => {
      this.page = data.pagingParams.page;
      this.previousPage = data.pagingParams.page;
      this.reverse = data.pagingParams.ascending;
      this.predicate = data.pagingParams.predicate;
    });
  }

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.exclusionServiceService
      .queryServiceExclus({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
        gestionnaireId: this.stateStorageService.getUserInfos().idStructure,
        typeStructureId: this.typeStructureId,
      })
      .subscribe(
        (res: HttpResponse<IExclusionService[]>) => {
          this.isLoading = false;
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }
  transition(): void {
    this.router.navigate(['/exclusion/list-exclus'], {
      queryParams: {
        page: this.page,
        size: this.itemsPerPage,
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    });
    this.loadPage();
  }

  clear(): void {
    this.page = 0;
    this.router.navigate([
      '/exclusion/list-exclus',
      {
        page: this.page,
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    ]);
    this.loadPage();
  }

  ngOnInit(): void {
    this.isSaving = false;
    this.serviceOffertsExclus = [];
    this.handleNavigation();
    this.accountService.identity().subscribe((account: any) => {
      this.currentAccount = account;
    });
    this.exclusionServiceService.queryTypeStructure().subscribe((res: HttpResponse<IStructureTypeStructure[]>) => {
      if (res.body) {
        this.typeStructures = res.body;
        this.typeStructures = this.typeStructures.filter(
          typeStructure => typeStructure?.structure?.id === this.stateStorageService.getUserInfos().idStructure
        );
      }
    });
  }

  trackId(index: number, item: IExclusionService): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }

  choixTypeAssureur(typeStructure: IStructureTypeStructure): void {
    if (typeStructure != null) {
      this.typeStructureId = typeStructure?.typeStructure?.id;
      this.page = 1;
      this.loadPage();
    } else {
      this.page = 1;
      this.typeStructureId = 0;
      this.loadPage();
    }
  }

  registerChangeInExclusionServices(): void {
    this.eventSubscriber = this.eventManager.subscribe('exclusionServiceListModification', this.loadPage());
  }

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  protected onSuccess(data: IExclusionService[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/exclusion-service/list-exclus'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.serviceOffertsExclus = data ?? [];
    this.ngbPaginationPage = this.page;
  }

  protected sort(): string[] {
    const result = [this.predicate + ',' + (this.ascending ? 'asc' : 'desc')];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }

  protected paginateServices(data: IExclusionService[]): void {
    this.serviceOffertsExclus = data;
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
        this.loadPage(pageNumber, true);
      }
    });
  }
}

import { Component, OnInit } from '@angular/core';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, Subscription } from 'rxjs';
import { SchemaComptableService } from './schema-comptable.service';
import { ISchemaComptable } from './model/schema-comptable.model';
import { AccountService } from 'app/core/auth/account.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';

@Component({
  selector: 'jhi-schema-comptable',
  templateUrl: './schema-comptable.component.html',
})
export class SchemaComptableComponent implements OnInit {
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;

  currentAccount: any;
  schemaComptables?: ISchemaComptable[];
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  previousPage: any;
  reverse: any;
  id_structure_connect?: number;

  constructor(
    protected schemaComptableService: SchemaComptableService,
    // protected parseLinks: JhiParseLinks,
    // protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    // protected eventManager: JhiEventManager,
    private stateStorageService: StateStorageService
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

    this.schemaComptableService
      .query({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
        idStructureConnect: this.id_structure_connect,
      })
      .subscribe(
        (res: HttpResponse<ISchemaComptable[]>) => {
          this.isLoading = false;
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  clear(): void {
    this.page = 0;
    this.router.navigate([
      '/schema-comptable',
      {
        page: this.page,
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    ]);
    this.loadPage();
  }

  ngOnInit(): void {
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // L'Id Structure du régime
    console.log('this.id_structure_connect ************ ', this.id_structure_connect);
    this.handleNavigation();
  }

  trackId(index: number, item: ISchemaComptable): any {
    return item.id;
  }

  protected sort(): string[] {
    let result: string[];
    result = [];
    if (this.predicate && this.reverse) {
      const trie = `${this.predicate},${this.reverse ? 'asc' : 'desc'}`;
      result = [trie];
      if (this.predicate !== 'id') {
        result.push('id');
      }
    }
    return result;
  }

  protected onSuccess(data: ISchemaComptable[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/schema-comptable'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.schemaComptables = data ?? [];
    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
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

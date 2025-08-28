import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, Subject, Subscription } from 'rxjs';
import { debounceTime, filter, map } from 'rxjs/operators';
import { OperationService } from './operation.service';
import { IOperation } from './model/operation.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap';
import { DatePipe } from '@angular/common';
import { INatureOperation } from '../nature-operation/model/nature-operation.model';
import { NatureOperationService } from '../nature-operation';

@Component({
  selector: 'jhi-operation',
  templateUrl: './operation.component.html',
})
export class OperationComponent implements OnInit {
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;

  currentAccount: any;
  operations?: IOperation[];
  natureOperations?: INatureOperation[];
  nature?: number;
  fromDate?: string;
  toDate?: string;
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  previousPage: any;
  reverse: any;

  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  constructor(
    public datepipe: DatePipe,
    protected operationService: OperationService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    private stateStorageService: StateStorageService,
    private natureOperationService: NatureOperationService
  ) {
    this.itemsPerPage = ITEMS_PER_PAGE;
    this.routeData = this.activatedRoute.data.subscribe(data => {
      if (data.pagingParams !== undefined) {
        if (data.pagingParams.page !== undefined) {
          this.page = data.pagingParams.page;
          this.previousPage = data.pagingParams.page;
        }
        this.reverse = data.pagingParams.ascending;
        this.predicate = data.pagingParams.predicate;
      }
    });
  }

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

  querySearch(page?: number): void {
    if (this.fromDate === undefined || this.fromDate === null) {
      this.fromDate = '';
    }

    if (this.toDate === undefined || this.toDate === null) {
      this.toDate = '';
    }

    if (this.nature === null || this.nature === undefined) {
      this.nature = 0;
    }

    const pageToLoad: number = page ?? this.page ?? 1;

    const queryParams = {
      page: this.page,
      size: this.itemsPerPage,
      nature: this.nature,
      fromDate: this.fromDate,
      toDate: this.toDate,
      structureId: this.stateStorageService.getUserInfos().idStructure,
    };

    this.operationService.querySearch(queryParams).subscribe(
      (res: HttpResponse<IOperation[]>) => {
        this.isLoading = false;
        this.onSuccess(res.body, res.headers, pageToLoad, true);
      },
      () => {
        this.isLoading = false;
        this.onError();
      }
    );
  }

  loadNatureOperation(): void {
    this.natureOperationService
      .queryNatureOpeByTypeStructConnect(this.stateStorageService.getUserInfos().idTypeStructure!)
      .subscribe(res => {
        if (res.body) {
          this.natureOperations = res.body;
        }
      });
  }

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.operationService
      .queryByStructure({
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
        structureId: this.stateStorageService.getUserInfos().idStructure,
      })
      .subscribe(
        (res: HttpResponse<IOperation[]>) => {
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
    this.router.navigate(['/operation'], {
      queryParams: {
        page: this.page,
        size: this.itemsPerPage,
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    });
  }

  clear(): void {
    this.page = 0;
    /*    this.router.navigate([
      '/operation',
      {
        page: this.page,
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    ]); */
    // this.loadAll();
    this.nature = undefined;
    this.fromDate = undefined;
    this.toDate = undefined;
    this.operations = [];
  }

  ngOnInit(): void {
    this.initMessage();
    //this.handleNavigation();
    this.loadNatureOperation();
  }

  trackId(index: number, item: IOperation): any {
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

  protected onSuccess(data: IOperation[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['operation'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.operations = data ?? [];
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

import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IParrainage } from './parrainage.model';
import { EtatParrainage } from './parrainage.model';
import { AccountService } from 'app/core/auth/account.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';

import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { ParrainageService } from './parrainage.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'jhi-parrainage-traite',
  templateUrl: './parrainage-traite.component.html',
})
export class ParrainageTraiteComponent implements OnInit {
  currentAccount: any;
  parrainages?: IParrainage[];
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  totalItems: any;
  itemsPerPage: any;
  page = 1;
  predicate: any;
  previousPage: any;
  reverse: any;

  fromDate?: string;
  toDate?: string;
  nomPrenomParrain?: string;

  codeStructure?: string;

  constructor(
    protected parrainageService: ParrainageService,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected eventManager: JhiEventManager,
    private datePipe: DatePipe,
    protected stateStorageService: StateStorageService
  ) {
    this.itemsPerPage = ITEMS_PER_PAGE;
  }

  an2000(): void {
    const dateFormat = 'yyyy-MM-dd';
    let fromDate: Date = new Date('2000-01-01');

    if (fromDate.getMonth() === 0) {
      fromDate = new Date(fromDate.getFullYear() - 1, 11, fromDate.getDate());
    } else {
      fromDate = new Date(fromDate.getFullYear(), fromDate.getMonth() - 1, fromDate.getDate());
    }

    this.fromDate = this.datePipe.transform(fromDate, dateFormat)!;
  }

  previousMonth(): void {
    const dateFormat = 'yyyy-MM-dd';
    let fromDate: Date = new Date();

    if (fromDate.getMonth() === 0) {
      fromDate = new Date(fromDate.getFullYear() - 1, 11, fromDate.getDate());
    } else {
      fromDate = new Date(fromDate.getFullYear(), fromDate.getMonth() - 1, fromDate.getDate());
    }

    this.fromDate = this.datePipe.transform(fromDate, dateFormat)!;
  }

  today(): void {
    const dateFormat = 'yyyy-MM-dd';
    // Today + 1 day - needed if the current day must be included
    const today: Date = new Date();
    today.setDate(today.getDate() + 1);
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    this.toDate = this.datePipe.transform(date, dateFormat)!;
  }

  loadAll(page?: any, dontNavigate?: boolean): void {
    const pageToLoad: number = page ?? this.page ?? 1;

    this.parrainageService
      .queryStructure({
        etatParrainage: EtatParrainage.TRAITE,
        codeStructure: this.codeStructure,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
      })
      .subscribe(
        (res: HttpResponse<IParrainage[]>) => {
          this.paginateParrainages(res.body!, res.headers, pageToLoad);
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
  }

  loadPage(page: number): void {
    if (page !== this.previousPage) {
      this.previousPage = page;
      this.transition();
    }
  }

  transition(): void {
    this.router.navigate(['/parrainage/traite'], {
      queryParams: {
        page: this.page,
        size: this.itemsPerPage,
        sort: this.predicate,
      },
    });
    this.loadAll();
    console.log('transs');
  }

  clear(): void {
    this.page = 1;
    /* this.router.navigate([
      '/parrainage/traite',
      {
        page: this.page,
        sort: this.predicate,
      },
    ]); */
    this.loadAll();
    this.nomPrenomParrain = undefined;
    this.fromDate = undefined;
    this.toDate = undefined;
  }

  ngOnInit(): void {
    this.codeStructure = this.stateStorageService.getUserInfos().codeStructure;
    this.loadAll();
    /* this.accountService.identity().then(account => {
            this.currentAccount = account;
        }); */
    this.registerChangeInParrainages();
  }

  trackId(index: number, item: IParrainage): any {
    return item.id;
  }

  registerChangeInParrainages(): void {
    console.log('ok');

    //this.eventSubscriber = this.eventManager.subscribe('parrainageListModification', response => this.loadAll());
  }

  sort(): void {
    const result = [this.predicate];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    result;
  }

  querySearch(): void {
    if (this.fromDate === undefined || this.fromDate === null) {
      this.an2000();
    }

    if (this.toDate === undefined || this.toDate === null) {
      this.today();
    }

    if (this.nomPrenomParrain !== undefined && this.fromDate !== undefined && this.toDate !== undefined) {
      this.parrainageService
        .querySearchStruture({
          etatParrainage: EtatParrainage.TRAITE,
          nomPrenomParrain: this.nomPrenomParrain,
          fromDate: this.fromDate,
          toDate: this.toDate,
          codeStructure: this.codeStructure,
          page: this.page - 1,
          size: this.itemsPerPage,
        })
        .subscribe(
          (res: HttpResponse<IParrainage[]>) => {
            this.parrainages = res.body!;
            this.totalItems = Number(res.headers.get('X-Total-Count'));
          },
          (res: HttpErrorResponse) => this.onError(res.message)
        );
    }
  }

  protected paginateParrainages(data: IParrainage[], headers: HttpHeaders, page?: any): void {
    this.parrainages = data;
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
  }

  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null, undefined);
  }
}

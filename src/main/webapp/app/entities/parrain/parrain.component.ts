import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IParrain } from './parrain.model';
import { AccountService } from 'app/core/auth/account.service';

import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { ParrainService } from './parrain.service';

@Component({
  selector: 'jhi-parrain',
  templateUrl: './parrain.component.html',
})
export class ParrainComponent implements OnInit {
  currentAccount: any;
  parrains?: IParrain[];
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  totalItems: any;
  itemsPerPage: any;
  page: any;
  predicate: any;
  previousPage: any;
  reverse: any;

  constructor(
    protected parrainService: ParrainService,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected eventManager: JhiEventManager
  ) {
    this.itemsPerPage = ITEMS_PER_PAGE;
    /* this.routeData = this.activatedRoute.data.subscribe(data => {
      this.page = 0;
      this.previousPage = data.pagingParams.page;
      this.reverse = data.pagingParams.ascending;
      this.predicate = data.pagingParams.predicate;
    }); */
  }

  loadAll(): void {
    this.parrainService
      .query({
        page: this.page - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(res => {
        if (res.body) {
          this.parrains = res.body;
          console.log('RDTZYGUHIJKPL');
        }
      });
  }

  loadPage(page: number): void {
    if (page !== this.previousPage) {
      this.previousPage = page;
      this.transition();
    }
  }

  transition(): void {
    this.router.navigate(['/parrain'], {
      queryParams: {
        page: this.page,
        size: this.itemsPerPage,
        sort: this.predicate,
      },
    });
    this.loadAll();
  }

  clear(): void {
    this.page = 0;
    this.router.navigate([
      '/parrain',
      {
        page: this.page,
        sort: this.predicate,
      },
    ]);
    this.loadAll();
  }

  ngOnInit(): void {
    this.loadAll();
    /*  this.accountService.identity().then(account => {
      this.currentAccount = account;
    }); */
    this.registerChangeInParrains();
  }

  trackId(index: number, item: IParrain): number | undefined {
    return item.id;
  }

  registerChangeInParrains(): void {
    //this.eventSubscriber = this.eventManager.subscribe('parrainListModification', response => this.loadAll());
    console.log('ok');
  }

  sort(): string[] | undefined | null {
    const result = [];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }

  protected paginateParrains(data: IParrain[], headers: HttpHeaders): void {
    //this.links = this.parseLinks.parse(headers.get('link')!);
    this.totalItems = parseInt(headers.get('X-Total-Count')!, 10);
    this.parrains = data;
  }

  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null, undefined);
  }
}

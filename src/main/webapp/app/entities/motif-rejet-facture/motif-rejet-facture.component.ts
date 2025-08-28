import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IMotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';
import { MotifRejetFactureService } from './motif-rejet-facture.service';
import { AccountService } from '../../core/auth/account.service';
import { ITEMS_PER_PAGE } from '../../config/pagination.constants';

@Component({
  selector: 'jhi-motif-rejet-facture',
  templateUrl: './motif-rejet-facture.component.html',
})
export class MotifRejetFactureComponent implements OnInit, OnDestroy {
  currentAccount: any;
  motifRejetFactures!: IMotifRejetFacture[] | null;
  error: any;
  success: any;
  eventSubscriber!: Subscription;
  routeData: any;
  links: any;
  totalItems: any;
  itemsPerPage: any;
  predicate: any;
  previousPage: any;
  reverse: any;
  ascending!: boolean;

  isLoading = false;
  page?: any;

  constructor(
    protected motifRejetFactureService: MotifRejetFactureService,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    protected activatedRoute: ActivatedRoute,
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

  /* loadAll() {
      this.isLoading = true;
      const pageToLoad: number = this.page ?? 1;

        this.
            .query({
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })

            .subscribe(
              (res: HttpResponse<IMotifRejetFacture[]>) => {
               // this.isLoading = false;
                this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
              },
           /* .subscribe(
                (res: HttpResponse<IMotifRejetFacture[]| null>) =>
                 this.paginateMotifRejetFactures(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }*/

  loadAll(): void {
    this.isLoading = true;
    this.motifRejetFactureService
      .query({
        page: this.page - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IMotifRejetFacture[]>) => {
          this.isLoading = false;
          this.onSuccess(res.body, res.headers);
        },
        () => (this.isLoading = false)
      );
  }

  loadPage(page: number): void {
    if (page !== this.previousPage) {
      this.previousPage = page;
      this.transition();
    }
  }

  transition(): void {
    this.router.navigate(['/motif-rejet-facture'], {
      queryParams: {
        page: this.page,
        size: this.itemsPerPage,
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    });
    this.loadAll();
  }

  clear(): void {
    this.page = 0;
    this.router.navigate([
      '/motif-rejet-facture',
      {
        page: this.page,
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    ]);
    this.loadAll();
  }

  ngOnInit(): void {
    this.loadAll();
    this.registerChangeInMotifRejetFactures();
  }

  ngOnDestroy(): void {
    this.eventManager.destroy(this.eventSubscriber);
  }

  trackId(index: number, item: IMotifRejetFacture): any {
    return item.id;
  }

  registerChangeInMotifRejetFactures(): void {
    this.eventSubscriber = this.eventManager.subscribe('motifRejetFactureListModification', (response: { content: string }) => {
      this.onError(response.content);
      this.loadAll();
    });
  }

  sort(): any {
    const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }

  private onSuccess(motifRejetFactures: IMotifRejetFacture[] | null, headers: HttpHeaders): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.motifRejetFactures = motifRejetFactures;
  }
  protected paginateMotifRejetFactures(data: IMotifRejetFacture[], headers: HttpHeaders) {
    // this.links = this.parseLinks.parse(headers.get('link'));
    // this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
    this.motifRejetFactures = data;
  }

  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null);
  }
}

import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';

import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { AccountService } from 'app/core/auth/account.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ICaisse } from 'app/shared/model/caisse.model';
import { CaisseService } from 'app/entities/caisse/service/caisse.service';
import { CaisseDeleteDialogComponent } from 'app/entities/caisse/delete/caisse-delete-dialog.component';

@Component({
  selector: 'jhi-caisse',
  templateUrl: './caisse.component.html',
})
export class CaisseComponent implements OnInit {
  isLoading = false;
  isSaving = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;

  currentAccount: any;
  caisses?: ICaisse[];
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  previousPage: any;
  reverse: any;
  id_structure_connect?: number;

  protected ngbModalRef?: NgbModalRef;

  constructor(
    protected caisseService: CaisseService,
    // protected parseLinks: JhiParseLinks,
    // protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    protected activatedRoute: ActivatedRoute,
    private stateStorageService: StateStorageService,
    protected router: Router,
    protected modalService: NgbModal
  ) {}

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    if (this.id_structure_connect) {
      this.caisseService
        .queryCaisseStructConnect(this.id_structure_connect, {
          page: pageToLoad - 1,
          size: this.itemsPerPage,
          sort: this.sort(),
          idStructureConnect: this.id_structure_connect,
        })
        .subscribe(
          (res: HttpResponse<ICaisse[]>) => {
            this.isLoading = false;
            this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
          },
          () => {
            this.isLoading = false;
            this.onError();
          }
        );
    }
  }

  transition(): void {
    this.router.navigate(['/caisse'], {
      queryParams: {
        page: this.page,
        size: this.itemsPerPage,
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    });
    // this.loadAll();
  }

  clear(): void {
    this.page = 0;
    this.router.navigate([
      '/caisse',
      {
        page: this.page,
        sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc'),
      },
    ]);
    // this.loadAll();
  }

  ngOnInit(): void {
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    this.handleNavigation();
    /* this.loadAll();
        this.accountService.identity().then(account => {
            this.currentAccount = account;
        });
        this.registerChangeInCaisses(); */
  }

  trackId(index: number, item: ICaisse): any {
    return item.id;
  }
  deleteCaisse(caisse: ICaisse): void {
    this.ngbModalRef = this.modalService.open(CaisseDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static', centered: true });
    this.ngbModalRef.componentInstance.caisse = caisse;
    this.ngbModalRef.result.then(
      result => {
        this.router.navigate([{ outlets: { popup: null } }]);
        // this.ngbModalRef = null;
      },
      reason => {
        this.router.navigate([{ outlets: { popup: null } }]);
        // this.ngbModalRef = null;
      }
    );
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

  protected onSuccess(data: ICaisse[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/nature-operation'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.caisses = data ?? [];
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

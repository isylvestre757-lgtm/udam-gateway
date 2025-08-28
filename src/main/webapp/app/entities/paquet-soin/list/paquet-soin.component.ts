import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, Subject } from 'rxjs';
import { NgbAlert, NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { IPaquetSoin } from '../paquet-soin.model';

import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { PaquetSoinService } from '../service/paquet-soin.service';
import { PaquetSoinDeleteDialogComponent } from '../delete/paquet-soin-delete-dialog.component';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { IStructureTypeStructure } from '../../../shared/model/structure-type-structure.model';
import { debounceTime } from 'rxjs/operators';
@Component({
  selector: 'jhi-paquet-soin',
  templateUrl: './paquet-soin.component.html',
})
export class PaquetSoinComponent implements OnInit {
  typeMessage?: string;
  _success = new Subject<string>();
  staticAlertClosed = false;
  paquetSoins?: IPaquetSoin[];
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  typeStructureId!: any;
  structureId!: any;
  typeStructuregestId!: any;
  motCles!: string;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;
  constructor(
    private stateStorageService: StateStorageService,
    protected paquetSoinService: PaquetSoinService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected modalService: NgbModal
  ) {}

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    // this.typeStructureId = this.stateStorageService.getUserInfos().idTypeStructure;
    this.structureId = this.stateStorageService.getUserInfos().idStructure;
    console.log;
    this.paquetSoinService
      .querySearch({
        structureId: this.structureId,
        motCles: this.motCles,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IPaquetSoin[]>) => {
          this.isLoading = false;
          this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  ngOnInit(): void {
    this.motCles = '';
    this.handleNavigation();
  }

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(10000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }

  recherche(): void {
    this.loadPage();
  }

  effacer(): void {
    this.motCles = '';
    this.loadPage();
  }

  trackId(index: number, item: IPaquetSoin): number {
    return item.id!;
  }

  delete(paquetSoin: IPaquetSoin): void {
    const modalRef = this.modalService.open(PaquetSoinDeleteDialogComponent, { size: 'lg', backdrop: 'static', centered: true });
    modalRef.componentInstance.paquetSoin = paquetSoin;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.loadPage();
      }
    });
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

  protected onSuccess(data: IPaquetSoin[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/paquet-soin'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.paquetSoins = data ?? [];
    console.log('  this.paquetSoins', this.paquetSoins);
    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
}

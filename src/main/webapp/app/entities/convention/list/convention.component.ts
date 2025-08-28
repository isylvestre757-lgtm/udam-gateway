import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, Subject } from 'rxjs';
import { NgbAlert, NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { IConvention } from '../convention.model';

import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { ConventionService } from '../service/convention.service';
import { ConventionDeleteDialogComponent } from '../delete/convention-delete-dialog.component';
import { IInfosPrestataire } from 'app/shared/model/infos-prestataire';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ISpecialite } from 'app/shared/model/specialite.model';
import { IInfosSpecialite } from 'app/shared/model/infos-specialite';
import { debounceTime } from 'rxjs/operators';

@Component({
  selector: 'jhi-convention',
  templateUrl: './convention.component.html',
})
export class ConventionComponent implements OnInit {
  pharmacies?: IInfosPrestataire[];
  pharmacie?: IInfosPrestataire;
  structuresSoins?: IInfosPrestataire[];
  structureSoins?: IInfosPrestataire;
  specialites?: ISpecialite[];
  specialite?: ISpecialite;
  codeTypePrestataire = '';

  conventions?: IConvention[];
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;

  motCles!: string;

  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  constructor(
    private stateStorageService: StateStorageService,
    protected conventionService: ConventionService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected modalService: NgbModal
  ) {}

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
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

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.conventionService
      .querySearch({
        structureAssureurId: this.stateStorageService.getUserInfos().idStructure,
        motCles: this.motCles,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe((res: HttpResponse<IConvention[]>) => {
        console.log('res', res);
        this.isLoading = false;
        console.log('resoooooooooooooooooo', res.body);
        this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
      });
  }

  getSpecialitesByPrestataire(prestataireId: number | undefined | null): void {
    if (prestataireId !== undefined && prestataireId != null) {
      this.conventionService.findSpecialitesByPrestataire(prestataireId).subscribe((res: HttpResponse<IInfosSpecialite[]>) => {
        if (res.body !== null) {
          if (res.body !== undefined && res.body !== null) {
            this.specialites = res.body;
          }
        }
      });
    }
  }

  ngOnInit(): void {
    this.initMessage();
    this.motCles = '';
    this.handleNavigation();
  }

  trackId(index: number, item: IConvention): number {
    return item.id!;
  }

  delete(convention: IConvention): void {
    const modalRef = this.modalService.open(ConventionDeleteDialogComponent, { size: 'lg', backdrop: 'static', centered: true });
    modalRef.componentInstance.convention = convention;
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

  protected onSuccess(data: IConvention[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/convention'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.conventions = data ?? [];
    console.log('this.conventions', this.conventions);
    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
}

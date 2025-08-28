import { Component, OnInit } from '@angular/core';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { ITypeBeneficiaire } from '../type-beneficiaire.model';

import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { TypeBeneficiaireService } from '../service/type-beneficiaire.service';
import { TypeBeneficiaireDeleteDialogComponent } from '../delete/type-beneficiaire-delete-dialog.component';
import { StateStorageService } from 'app/core/auth/state-storage.service';

@Component({
  selector: 'jhi-type-beneficiaire',
  templateUrl: './type-beneficiaire.component.html',
})
export class TypeBeneficiaireComponent implements OnInit {
  typeBeneficiaires?: ITypeBeneficiaire[];
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  motCles?: string;
  structureId!: any;
  constructor(
    protected typeBeneficiaireService: TypeBeneficiaireService,
    private stateStorageService: StateStorageService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected modalService: NgbModal
  ) {}

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.structureId = this.stateStorageService.getUserInfos().idStructure;
    this.typeBeneficiaireService
      .query({
        structureId: this.structureId,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<ITypeBeneficiaire[]>) => {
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
    this.handleNavigation();
    this.motCles = '';
  }

  trackId(index: number, item: ITypeBeneficiaire): number {
    return item.id!;
  }

  effacer(): void {
    this.motCles = undefined;
    this.loadPage();
  }

  recherche(): void {
    if (this.motCles !== null && this.motCles !== undefined && this.motCles !== '') {
      console.log(this.motCles);

      const params = {
        motCles: this.motCles,
        structureId: this.structureId,

        size: this.itemsPerPage,
        sort: this.sort(),
      };

      this.typeBeneficiaireService.querySearch(params).subscribe(res => {
        if (res.body) {
          this.onSuccess(res.body, res.headers, 1, false);
        } else {
          this.typeBeneficiaires = [];
        }
      });
    } else {
      this.loadPage();
    }
  }

  delete(typeBeneficiaire: ITypeBeneficiaire): void {
    const modalRef = this.modalService.open(TypeBeneficiaireDeleteDialogComponent, { size: 'lg', backdrop: 'static', centered: true });
    modalRef.componentInstance.typeBeneficiaire = typeBeneficiaire;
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

  protected onSuccess(data: ITypeBeneficiaire[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/type-beneficiaire'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.typeBeneficiaires = data ?? [];
    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
}

import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { HistoriquebenefquitteService } from '../service/historiquebenefquitte.service';
import { JhiAlertService } from 'ng-jhipster';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { MutuelleService } from 'app/entities/mutuelle/service/mutuelle.service';
import { LocaliteService } from 'app/entities/localite';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import { combineLatest } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'jhi-historiquebenefquitte',
  templateUrl: './historiquebenefquitte.component.html',
})
export class HistoriquebenefquitteComponent implements OnInit {
  benefSusps?: IBeneficiaire[];
  benefBloques?: IBeneficiaire[];
  benefExclus?: IBeneficiaire[];
  benefQuittes?: IBeneficiaire[];
  benefRadies?: IBeneficiaire[];
  benefDecedes?: IBeneficiaire[];
  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;

  constructor(
    protected jhiAlertService: JhiAlertService,
    protected stateStorageService: StateStorageService,
    protected localiteService: LocaliteService,
    protected historiqueBenefService: HistoriquebenefquitteService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router
  ) {}

  ngOnInit(): void {
    this.handleNavigation();
  }

  loadPage(page?: number, dontNavigate?: boolean): void {
    //this.periodiciteByBeneficiaire();
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    //gestion des benef suspendus
    this.historiqueBenefService
      .querySuspend({
        etat: 'suspendre',
        structureId: this.stateStorageService.getUserInfos().idStructure!,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IBeneficiaire[]>) => {
          this.isLoading = false;
          if (res.body) {
            this.benefSusps = res.body;
          }

          // this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
    //gestion des benef bloques
    this.historiqueBenefService
      .querySuspend({
        etat: 'bloquer',
        structureId: this.stateStorageService.getUserInfos().idStructure!,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IBeneficiaire[]>) => {
          this.isLoading = false;
          if (res.body) {
            this.benefBloques = res.body;
          }

          // this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );

    //gestion des benef exclus
    this.historiqueBenefService
      .querySuspend({
        etat: 'exclus',
        structureId: this.stateStorageService.getUserInfos().idStructure!,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IBeneficiaire[]>) => {
          this.isLoading = false;
          if (res.body) {
            this.benefExclus = res.body;
          }

          // this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );

    //gestion des benef deces
    this.historiqueBenefService
      .querySuspend({
        etat: 'deces',
        structureId: this.stateStorageService.getUserInfos().idStructure!,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IBeneficiaire[]>) => {
          this.isLoading = false;
          if (res.body) {
            this.benefDecedes = res.body;
          }

          // this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
    //gestion des benef radiés
    this.historiqueBenefService
      .querySuspend({
        etat: 'radiation',
        structureId: this.stateStorageService.getUserInfos().idStructure!,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IBeneficiaire[]>) => {
          this.isLoading = false;
          if (res.body) {
            this.benefRadies = res.body;
          }

          // this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
    //gestion des benef quittés
    this.historiqueBenefService
      .querySuspend({
        etat: 'quitter',
        structureId: this.stateStorageService.getUserInfos().idStructure!,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IBeneficiaire[]>) => {
          this.isLoading = false;
          if (res.body) {
            this.benefQuittes = res.body;
          }

          // this.onSuccess(res.body, res.headers, pageToLoad, !dontNavigate);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
  }

  trackId(index: number, item: IBeneficiaire): number {
    return item.id!;
  }

  protected handleNavigation(): void {
    combineLatest([this.activatedRoute.data, this.activatedRoute.queryParamMap]).subscribe(([data, params]) => {
      const page = params.get('page');
      const pageNumber = page !== null ? +page : 1;
      const defaultSort = 'id,asc';
      const sort = defaultSort.split(',');
      // const sort = (params.get('sort') ?? data['defaultSort']).split(',');
      const predicate = sort[0];
      const ascending = sort[1] === 'asc';
      if (pageNumber !== this.page || predicate !== this.predicate || ascending !== this.ascending) {
        this.predicate = predicate;
        this.ascending = ascending;
        this.loadPage(pageNumber, true);
        //this.getStructure();
      }
    });
  }
  protected onSuccess(data: IBeneficiaire[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    if (navigate) {
      this.router.navigate(['/historique-benef/'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.benefSusps = data ?? [];
    console.log('this.benefSusps ', this.benefSusps);
    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }

  protected sort(): string[] {
    const result = [this.predicate + ',' + (this.ascending ? 'asc' : 'desc')];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return result;
  }

  /*protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null);
  }*/
}

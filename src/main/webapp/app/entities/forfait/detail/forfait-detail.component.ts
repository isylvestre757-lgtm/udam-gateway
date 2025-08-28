import { ICritereRechercheForfait } from './../../../shared/model/critere-recherche-forfait.model';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbAlert } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { IForfaitPrestation } from '../forfait-prestation.model';
import { IForfaitMedicament } from '../forfait-medicament.model';
import { ICritereRechercheServiceOffert } from 'app/shared/model/critere-recherche-service-offert.model';
import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { combineLatest, Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

import { IForfait } from '../forfait.model';
import { ForfaitService } from '../service/forfait.service';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { ConventionService } from 'app/entities/convention/service/convention.service';
import { IPrestation } from '../prestation.model';
import { ICritereRecherchePrestation } from 'app/shared/model/critere-recherche-prestation.model';
import { ICritereRechercheMedicament } from 'app/shared/model/critere-recherche-medicament.model';
import { IMedicament } from 'app/shared/model/medicament.model';

@Component({
  selector: 'jhi-forfait-detail',
  templateUrl: './forfait-detail.component.html',
})
export class ForfaitDetailComponent implements OnInit {
  forfait: IForfait | null = null;

  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  isLoading = false;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;

  previousPage: any;
  reverse: any;
  allItemsSelected = false;
  nbreService!: string;
  firstPagin = 0;

  forfaitPrestations?: IForfaitPrestation[];

  forfaitMedicaments?: IForfaitMedicament[];

  constructor(
    protected router: Router,
    protected activatedRoute: ActivatedRoute,
    protected forfaitService: ForfaitService,
    private stateStorageService: StateStorageService
  ) {}

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(5000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }
  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  loadPage(page?: number): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.forfaitService
      .queryPrestationsByForfaitsDetails({
        forfaitId: this.forfait?.id,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        // size: 4,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IForfaitPrestation[]>) => {
          this.isLoading = false;
          this.onSuccessPrestation(res.body, res.headers, pageToLoad);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );

    this.forfaitService
      .queryMedicamentsByForfaitDetails({
        forfaitId: this.forfait?.id,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        // size: 4,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IForfaitMedicament[]>) => {
          this.isLoading = false;
          this.onSuccessMedicament(res.body, res.headers, pageToLoad);
        },
        () => {
          this.isLoading = false;
          //this.onError();
        }
      );
  }

  ngOnInit(): void {
    this.initMessage();
    this.activatedRoute.data.subscribe(({ forfait }) => {
      this.forfait = forfait;
      this.handleNavigation();
    });
  }

  previousState(): void {
    window.history.back();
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
      const defaultSort = 'id,asc';
      const sort = defaultSort.split(',');
      // const sort = (params.get('sort') ?? data['defaultSort']).split(',');
      const predicate = sort[0];
      const ascending = sort[1] === 'asc';
      if (pageNumber !== this.page || predicate !== this.predicate || ascending !== this.ascending) {
        this.predicate = predicate;
        this.ascending = ascending;
        this.loadPage(pageNumber);
      }
    });
  }

  protected onSuccessPrestation(data: IForfaitPrestation[] | null, headers: HttpHeaders, page: number): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    this.forfaitPrestations = data ?? [];
    const idPrestations = [];

    for (const forfaitPrestation of this.forfaitPrestations) {
      if (forfaitPrestation?.prestationId) {
        idPrestations?.push(forfaitPrestation?.prestationId);
      }
    }

    const criteres: ICritereRecherchePrestation = {
      prestationIds: idPrestations,
    };
    this.forfaitService.infosPrestations(criteres).subscribe((res: HttpResponse<IPrestation[]>) => {
      if (res.body !== null) {
        if (res.body !== undefined && res.body !== null && this.forfaitPrestations) {
          for (const forfaitPrestation of this.forfaitPrestations) {
            for (const presta of res.body) {
              if (presta.id === forfaitPrestation?.prestationId) {
                forfaitPrestation.code = presta.code;
                forfaitPrestation.libelle = presta.libelle;
              }
            }
          }
        }
      }
    });

    this.ngbPaginationPage = this.page;
  }

  protected onSuccessMedicament(data: IForfaitMedicament[] | null, headers: HttpHeaders, page: number): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    this.forfaitMedicaments = data ?? [];
    const idMedicaments = [];

    for (const forfaitMedicament of this.forfaitMedicaments) {
      if (forfaitMedicament?.medicamentId) {
        idMedicaments?.push(forfaitMedicament?.medicamentId);
      }
    }
    if (idMedicaments != null) {
      const criteres: ICritereRechercheMedicament = {
        medicamentIds: idMedicaments,
      };
      this.forfaitService.infosMedicaments(criteres).subscribe((res: HttpResponse<IMedicament[]>) => {
        if (res.body !== null) {
          if (res.body !== undefined && res.body !== null && this.forfaitMedicaments) {
            for (const forfaitMedicament of this.forfaitMedicaments) {
              for (const medoc of res.body) {
                if (medoc.id === forfaitMedicament?.medicamentId) {
                  if (medoc.formePharmaceutique !== null && medoc.nomCommercial !== null) {
                    forfaitMedicament.formeMedicament = medoc.formePharmaceutique;
                    forfaitMedicament.libellemedicament = medoc.nomCommercial;
                  }
                }
              }
            }
          }
        }
      });
    }
    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }
}

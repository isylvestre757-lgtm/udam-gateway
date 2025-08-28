import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { IParrainage } from './parrainage.model';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import * as moment from 'moment';
import { IParrain } from '../parrain/parrain.model';
import { ParrainService } from '../parrain/parrain.service';
import { ParrainageService } from './parrainage.service';
import { JhiAlertService, JhiParseLinks } from 'ng-jhipster';
import { filter, map } from 'rxjs/operators';
import { IBeneficiaireSunu, BeneficiaireSunu } from 'app/shared/model/beneficiaire-sunu.model';
import { ConfirmationDialogService } from 'app/confirmation-dialog/confirmation-dialog.service';
import { BeneficiaireSunuService } from './beneficiaire-sunu.service';
//import { BeneficiaireSunuService } from '../beneficiaire-sunu';

@Component({
  selector: 'jhi-parrainage-traite-detail',
  templateUrl: './parrainage-traite-detail.component.html',
})
export class ParrainageTraiteDetailComponent implements OnInit {
  parrainage?: IParrainage;
  isSaving?: boolean;

  parrains?: IParrain[];
  dateParrainage?: string;

  beneficiaireSunus?: IBeneficiaireSunu[];

  routeData: any;
  links: any;
  totalItems: any;
  itemsPerPage: any;
  page: any;
  predicate: any;
  previousPage: any;
  reverse: any;

  constructor(
    protected jhiAlertService: JhiAlertService,
    protected parrainageService: ParrainageService,
    protected parrainService: ParrainService,
    protected activatedRoute: ActivatedRoute,
    protected confirmationDialogService: ConfirmationDialogService,
    protected beneficiaireSunuService: BeneficiaireSunuService,
    protected router: Router,
    protected parseLinks: JhiParseLinks
  ) {
    this.itemsPerPage = ITEMS_PER_PAGE;
    this.routeData = this.activatedRoute.data.subscribe(data => {
      this.page = data.pagingParams.page;
      this.previousPage = data.pagingParams.page;
      this.reverse = data.pagingParams.ascending;
      this.predicate = data.pagingParams.predicate;
    });
  }

  ngOnInit(): void {
    this.isSaving = false;
    this.activatedRoute.data.subscribe(({ parrainage }) => {
      this.parrainage = parrainage;
      console.log(this.parrainage);

      this.dateParrainage = this.parrainage!.dateParrainage != null ? this.parrainage!.dateParrainage.format(DATE_TIME_FORMAT) : undefined;
      this.listeBeneficiaires(this.parrainage!.id!);
    });
    /*  this.parrainService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IParrain[]>) => mayBeOk.ok),
                map((response: HttpResponse<IParrain[]>) => response.body)
            )
            .subscribe((res: IParrain[]) => (this.parrains = res), (res: HttpErrorResponse) => this.onError(res.message));
 */
  }

  loadPage(page: number): void {
    if (page !== this.previousPage) {
      this.previousPage = page;
      this.transition();
    }
  }
  previousState(): void {
    window.history.back();
  }

  listeBeneficiaires(parrainageId: number): void {
    /*   this.beneficiaireSunuService
      .findBeneficiairesByParainage({ parrainageId: parrainageId, page: this.page - 1, size: this.itemsPerPage })
      .subscribe(
        (res: HttpResponse<IBeneficiaireSunu[]>) => this.paginateBeneficiaireSunus(res.body!, res.headers),
        (res: HttpErrorResponse) => this.onError(res.message)
      ); */

    this.beneficiaireSunuService.findBeneficiairesByParainage({ parrainageId: this.parrainage!.id }).subscribe(
      (res: HttpResponse<IBeneficiaireSunu[]>) => {
        if (res.body) {
          this.beneficiaireSunus = res.body;
          this.itemsPerPage = ITEMS_PER_PAGE;
          this.totalItems = Number(res.headers.get('X-Total-Count'));
        }

        let nbrBeneficiaireNonValide;
        if (this.beneficiaireSunus !== undefined && this.beneficiaireSunus !== null) {
          nbrBeneficiaireNonValide = this.parrainage!.nombreBeneficiaire! - this.beneficiaireSunus.length;
        } else {
          nbrBeneficiaireNonValide = this.parrainage!.nombreBeneficiaire;
        }

        if (nbrBeneficiaireNonValide) {
          for (let i = 0; i < nbrBeneficiaireNonValide; i++) {
            this.beneficiaireSunus!.push(new BeneficiaireSunu());
          }
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  sort(): any {
    const result = [this.predicate];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    return 1;
  }
  trackParrainById(index: number, item: IParrain): any {
    return item.id;
  }

  countNbrBeneficiaire(): any {
    //return new Array(this.parrainage!.nombreBeneficiaire);
    return 1;
  }

  transition(): void {
    this.router.navigate(['/parrainage/traite/', this.parrainage!.id, '/view'], {
      queryParams: {
        page: this.page,
        size: this.itemsPerPage,
        sort: this.predicate,
      },
    });
    this.listeBeneficiaires(this.parrainage!.id!);
  }

  clear(): void {
    this.page = 0;
    this.router.navigate([
      '/parrainage/traite/',
      this.parrainage!.id,
      '/view',
      {
        page: this.page,
        sort: this.predicate,
      },
    ]);
    this.listeBeneficiaires(this.parrainage!.id!);
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IParrainage>>): void {
    result.subscribe(
      (res: HttpResponse<IParrainage>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected paginateBeneficiaireSunus(data: IBeneficiaireSunu[], headers: HttpHeaders): void {
    //this.links = this.parseLinks.parse(headers.get('link'));
    //this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
    this.beneficiaireSunus = data;
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.previousState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null, undefined);
  }
}

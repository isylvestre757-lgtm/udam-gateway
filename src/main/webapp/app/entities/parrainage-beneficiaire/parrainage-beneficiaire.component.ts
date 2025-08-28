import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IParrainageBeneficiaire } from './parrainage-beneficiaire.model';
import { AccountService } from 'app/core/auth/account.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';

import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { ParrainageBeneficiaireService } from './parrainage-beneficiaire.service';
import { ICotisation } from 'app/shared/model/cotisation.model';
import { CotisationService } from '../cotisation/service/cotisation.service';
import { IMutuelle } from 'app/shared/model/mutuelle.model';
import { MutuelleService } from '../mutuelle/service/mutuelle.service';
import * as moment from 'moment';

@Component({
  selector: 'jhi-parrainage-beneficiaire',
  templateUrl: './parrainage-beneficiaire.component.html',
})
export class ParrainageBeneficiaireComponent implements OnInit {
  currentAccount: any;
  parrainageBeneficiaires?: IParrainageBeneficiaire[];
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
  days?: number;
  constructor(
    protected parrainageBeneficiaireService: ParrainageBeneficiaireService,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    protected cotisationService: CotisationService,
    protected mutuelleService: MutuelleService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected eventManager: JhiEventManager,
    protected stateStorageService: StateStorageService
  ) {
    this.itemsPerPage = ITEMS_PER_PAGE;
    this.routeData = this.activatedRoute.data.subscribe(data => {
      // this.page = data.pagingParams.page;
      /*  this.previousPage = data.pagingParams.page;
      this.reverse = data.pagingParams.ascending;
      this.predicate = data.pagingParams.predicate; */
    });
  }

  loadAll(page?: number): void {
    const pageToLoad: number = page ?? this.page ?? 1;

    this.parrainageBeneficiaireService
      .queryByStructure(this.stateStorageService.getUserInfos().codeStructure!, {
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IParrainageBeneficiaire[]>) => {
          if (res.body) {
            this.parrainageBeneficiaires = res.body;
            this.totalItems = Number(res.headers.get('X-Total-Count'));
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );

    console.log('ok');
  }

  loadPage(page: number): void {
    if (page !== this.previousPage) {
      this.previousPage = page;
      this.transition();
    }
  }

  transition(): void {
    this.router.navigate(['/parrainage-beneficiaire'], {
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
      '/parrainage-beneficiaire',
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
    this.registerChangeInParrainageBeneficiaires();
  }

  trackId(index: number, item: IParrainageBeneficiaire): any {
    return item.id;
  }

  registerChangeInParrainageBeneficiaires(): void {
    //this.eventSubscriber = this.eventManager.subscribe('parrainageBeneficiaireListModification', response => this.loadAll());
    console.log('ok');
  }

  sort(): void {
    const result = [this.predicate];
    if (this.predicate !== 'id') {
      result.push('id');
    }
    //return result;
  }

  protected paginateParrainageBeneficiaires(data: IParrainageBeneficiaire[], headers: HttpHeaders): void {
    //this.links = this.parseLinks.parse(headers.get('link'));
    //this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
    this.parrainageBeneficiaires = [];

    for (const parrainageBeneficiaire of data) {
      let mutuelle: IMutuelle;
      this.mutuelleService.findByCodeStructure(parrainageBeneficiaire.parrainage!.codeMutuelle!).subscribe(
        (res: HttpResponse<IMutuelle>) => {
          mutuelle = res.body!;

          if (res.body !== undefined) {
            const now = moment(new Date());

            /*  this.cotisationService
              .findCotisationByCodeAssure({
                codeAssure: parrainageBeneficiaire.beneficiaireSunu.codeAssure,
                structureId: mutuelle.structure.id,
              })
              .subscribe(
                (res: HttpResponse<ICotisation>) => {
                  if (res.body != undefined) {
                    console.log(' :::::::::::::: ', res.body);
                    let dateFinCotisation = moment(res.body.dateFin);
                    this.days = dateFinCotisation.diff(now, 'days');

                    if (this.days >= 0) parrainageBeneficiaire.beneficiaireSunu.cotisationAJour = true;
                    else parrainageBeneficiaire.beneficiaireSunu.cotisationAJour = false;
                  } else parrainageBeneficiaire.beneficiaireSunu.cotisationAJour = false;
                },
                (res: HttpErrorResponse) => {
                  parrainageBeneficiaire.beneficiaireSunu.cotisationAJour = false;
                  this.onError(res.message);
                }
              ); */
          }
        },
        (res: HttpErrorResponse) => {
          parrainageBeneficiaire.beneficiaireSunu!.cotisationAJour = false;
          this.onError(res.message);
        }
      );

      this.parrainageBeneficiaires.push(parrainageBeneficiaire);
    }
  }

  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null, undefined);
  }
}

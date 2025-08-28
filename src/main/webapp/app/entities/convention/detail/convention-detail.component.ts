import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { IPrestataireLocalisation } from 'app/shared/model/prestataire-localisation';
import { combineLatest, Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { IConvention } from '../convention.model';
import { ConventionService } from '../service/convention.service';
import { IConventionForfait } from 'app/entities/convention-forfait/convention-forfait.model';
import { ConventionForfaitService } from 'app/entities/convention-forfait/service/convention-forfait.service';
import { ICritereRechercheForfait } from 'app/shared/model/critere-recherche-forfait.model';
import { IForfait } from 'app/shared/model/forfait.model';
import { IConventionPaquetBen } from 'app/entities/convention-paquetBen/convention-paquetBen.model';
import { ConventionPaquetBenService } from 'app/entities/convention-paquetBen/service/convention-paquetBen.service';
import { ICritereRecherchePaquetBen } from 'app/shared/model/critere-recherche-paquet-ben.model';
import { ICritereRecherchePaquetSoin } from 'app/shared/model/critere-recherche-paquet-soin.model';
import { IPaquetSoin } from 'app/entities/paquet-soin/paquet-soin.model';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { IPrestation } from 'app/entities/forfait/prestation.model';

@Component({
  selector: 'jhi-convention-detail',
  templateUrl: './convention-detail.component.html',
})
export class ConventionDetailComponent implements OnInit {
  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  convention: IConvention | null = null;
  conventionForfaits?: IConventionForfait[];
  conventionPaquetBens?: IConventionPaquetBen[];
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
  prestationExclue?: IPrestation[] = [];

  // prestataireLocalisation: IPrestataireLocalisation | undefined;

  prestataireLocalisation: IPrestataire | undefined;

  constructor(
    protected router: Router,
    protected conventionService: ConventionService,
    protected activatedRoute: ActivatedRoute,
    protected conventionForfaitService: ConventionForfaitService,
    protected conventionPaquetBenService: ConventionPaquetBenService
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

  ngOnInit(): void {
    this.initMessage();
    this.activatedRoute.data.subscribe(({ convention }) => {
      this.convention = convention;
      // console.log(" this.convention.typeFacturation", this.convention?.typeFacturation)
      this.conventionService.findPrestataireConvById(convention.structurePrestataireId).subscribe(
        (res: HttpResponse<IPrestataire>) => {
          if (res.body !== null) {
            this.prestataireLocalisation = res.body;
          }
        },
        (res: HttpErrorResponse) => this.onErrorLoad(res.message)
      );

      this.handleNavigation();
      this.getConvenetionPrestationExclues(this.convention!.id!);
    });
  }

  getConvenetionPrestationExclues(convId: number): void {
    this.conventionService.getConvExclusion(convId).subscribe(res => {
      if (res.body) {
        this.prestationExclue = res.body;
        //console.log('braaaaaaaaaaaa', this.prestationExclue);
      }
    });
  }

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.conventionForfaitService
      .queryForfaitsByConventionDetails({
        conventionId: this.convention?.id,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        // size: 4,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IConventionForfait[]>) => {
          this.isLoading = false;
          this.onSuccessF(res.body, res.headers, pageToLoad);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );

    this.conventionPaquetBenService
      .queryPaquetBensByConventionDetails({
        conventionId: this.convention?.id,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
        // size: 4,
        sort: this.sort(),
      })
      .subscribe(
        (res: HttpResponse<IConventionPaquetBen[]>) => {
          this.isLoading = false;
          this.onSuccessA(res.body, res.headers, pageToLoad);
        },
        () => {
          this.isLoading = false;
          this.onError();
        }
      );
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

  protected onSuccessF(data: IConventionForfait[] | null, headers: HttpHeaders, page: number): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    this.conventionForfaits = data ?? [];

    // console.log("  this.conventionForfaits ",  this.conventionForfaits )

    const idServices = [];

    for (const conventionForfait of this.conventionForfaits) {
      if (conventionForfait?.forfaitId) {
        idServices?.push(conventionForfait?.forfaitId);
        // console.log("   idServices ",    idServices )
      }
    }
    const criteres: ICritereRechercheForfait = {
      forfaitIds: idServices,
    };
    console.log('criteres', criteres);
    this.conventionService.infosForfaits(criteres).subscribe((res: HttpResponse<IForfait[]>) => {
      console.log('res.bodyres.body', res.body);
      if (res.body !== null) {
        if (res.body !== undefined && res.body !== null && this.conventionForfaits) {
          for (const conventionForfait of this.conventionForfaits) {
            for (const Forfait of res.body) {
              if (Forfait.id === conventionForfait?.forfaitId) {
                conventionForfait.code = Forfait.code;
                conventionForfait.libelleForfait = Forfait.libelle;
                conventionForfait.montant = Forfait.montant;
                conventionForfait.taux = Forfait.taux;
                conventionForfait.ticketModerateur = Forfait.ticketModerateur;
                conventionForfait.tiersPayant = Forfait.tiersPayant;
              }
            }
          }
        }
      }
    });

    this.ngbPaginationPage = this.page;
  }

  protected onSuccessA(data: IConventionPaquetBen[] | null, headers: HttpHeaders, page: number): void {
    // console.log("Dans onSuccessA")
    this.totalItems = Number(headers.get('X-Total-Count'));
    this.page = page;
    this.conventionPaquetBens = data ?? [];

    console.log('  this.conventionPaquetBens ', this.conventionPaquetBens);

    const idPaquetBens = [];

    for (const conventionPaquetBen of this.conventionPaquetBens) {
      if (conventionPaquetBen?.paquetBenId) {
        idPaquetBens?.push(conventionPaquetBen?.paquetBenId);
        // console.log("   idServices ",    idServices )
      }
    }
    const criteres: ICritereRecherchePaquetSoin = {
      paquetSoinIds: idPaquetBens,
    };
    console.log('criteres', criteres);
    this.conventionService.infosPaquets(criteres).subscribe((res: HttpResponse<IPaquetSoin[]>) => {
      console.log('res.bodyres.body', res.body);
      if (res.body !== null) {
        if (res.body !== undefined && res.body !== null && this.conventionPaquetBens) {
          for (const conventionPaquetBen of this.conventionPaquetBens) {
            for (const paquetBen of res.body) {
              if (paquetBen.id === conventionPaquetBen?.paquetBenId) {
                conventionPaquetBen.code = paquetBen.code;
                conventionPaquetBen.libellePaquetBen = paquetBen.libelle;
                // conventionPaquetBen.montant = paquetBen.montant;
                //  conventionPaquetBen.taux = paquetBen.taux;
                //  conventionPaquetBen.ticketModerateur = paquetBen.ticketModerateur;
                //  conventionPaquetBen.tiersPayant = paquetBen.tiersPayant;
              }
            }
          }
        }
      }
    });

    this.ngbPaginationPage = this.page;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }

  protected onErrorLoad(errorMessage: string): void {
    this.afficheMessage(errorMessage, 'danger');
  }

  protected handleNavigation(): void {
    combineLatest([this.activatedRoute.data, this.activatedRoute.queryParamMap]).subscribe(([data, params]) => {
      const page = params.get('page');
      const pageNumber = page !== null ? +page : 1;
      // const sort = (params.get('sort') ?? data['defaultSort']).split(',');
      const defaultSort = 'id,asc';
      const sort = defaultSort.split(',');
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

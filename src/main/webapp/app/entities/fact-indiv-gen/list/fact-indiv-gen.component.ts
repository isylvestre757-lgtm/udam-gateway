import { Component, OnInit } from '@angular/core';
import { HttpResponse, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { FactIndivGenService } from '../service/fact-indiv-gen.service';
import { Subscription, combineLatest } from 'rxjs';
import { ITEMS_PER_PAGE } from '../../../config/pagination.constants';
import { IStructure } from '../../../shared/model/structure.model';
import { ITypeStructure } from '../../../shared/model/type-structure.model';
import { IPrestataire } from '../../../shared/model/prestataire.model';
import { ITypePrestataire } from '../../../shared/model/type-prestataire.model';
import { ILocalite } from 'app/shared/model/localite.model';
import { JhiParseLinks, JhiAlertService, JhiEventManager } from 'ng-jhipster';
import { AccountService } from '../../../core/auth/account.service';
import { StateStorageService } from '../../../core/auth/state-storage.service';
import { ActivatedRoute, Router } from '@angular/router';
import { LocaliteService } from '../../localite/localite.service';
import { TypeStructureService } from '../../type-structure/type-structure.service';
import { IFactureIndividuel } from '../../../shared/model/facture-individuel.model';
import { IMutuelle } from '../../../shared/model/mutuelle.model';
import { IBeneficiaire } from '../../beneficiaire/beneficiaire.model';
import { EtatFactureGlobale } from 'app/shared/enumeration/etat-facture-globale.enum';
import { userInfo } from 'os';
import { IUserInfos } from 'app/shared/model/userInfos';
import { EtatFactureIndiv } from 'app/shared/enumeration/etat-facture-indiv.enum';

@Component({
  selector: 'jhi-fact-indiv-gen',
  templateUrl: './fact-indiv-gen.component.html',
  styleUrls: ['./facture-globale.scss'],
})
export class FactIndivGenComponent implements OnInit {
  factIndivGens?: IFactureIndividuel[] = [];
  factureIndivRecherchee!: IFactureIndividuel[] | null;
  isLoading = false;

  currentAccount: any;

  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  previousPage: any;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  reverse: any;
  v_typeStructure?: number;
  structures?: IStructure[];
  structuresTypestructure?: IStructure[];
  typestructuresCategorie?: ITypeStructure[];
  factIndivGensRecherchees?: IFactureIndividuel[];
  v_structure?: number;
  id_structure_connect?: number;
  assureur?: IMutuelle;

  personnePhysiqueId?: number;
  beneficiaire?: IBeneficiaire | null;

  prestataires?: IPrestataire[] | null;
  prestataire?: IPrestataire;
  typePrestataires?: ITypePrestataire[];
  typePrestataire?: ITypePrestataire;

  typeStructures?: ITypeStructure[] | null;
  typeStructureId?: number;

  ngbModalRef?: NgbModalRef;

  fromDate?: string;
  toDate?: string;
  regions?: ILocalite[] | null;
  regionId?: number;
  prestataireId?: number;
  numberSearched!: string;
  localisationSearched?: number;
  typeStructureSearched?: number;
  dateFactureSearched!: string;
  montantInferieur?: number;
  montantSuperieur?: number;
  userInfo?: IUserInfos;

  private CODE_REGION = 'RG';
  private CODE_CATEGORIE_PRESTATAIRE = 'PRESTATAIRE';

  constructor(
    protected factureIndivGenService: FactIndivGenService,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    private stateStorageService: StateStorageService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router,
    protected eventManager: JhiEventManager,
    protected localiteService: LocaliteService,
    protected typeStructureService: TypeStructureService
  ) {}

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;
    this.factIndivGens = [];
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    // console.log(' this.id_structure_connect=!!!',  this.id_structure_connect);
    if (this.userInfo?.codeRoleMetier === 'ASSUREURCSU') {
      this.factureIndivGenService
        .getAllFactIndGratuit({
          page: pageToLoad - 1,
          size: this.itemsPerPage,
        })
        .subscribe(
          (res1: HttpResponse<IFactureIndividuel[]>) => {
            this.isLoading = false;
            this.onSuccess(res1.body, res1.headers, pageToLoad, !dontNavigate);
          },
          (res1: HttpErrorResponse) => {
            this.isLoading = false;
            this.onError();
          }
        );
    } else {
      if (this.id_structure_connect !== undefined) {
        this.factureIndivGenService.findAssureurByStructure(this.id_structure_connect).subscribe(
          (res: HttpResponse<IMutuelle>) => {
            if (res.body) {
              this.assureur = res.body;
            }

            if (this.assureur) {
              this.factureIndivGenService
                .getFactureGenere({
                  page: pageToLoad - 1,
                  size: this.itemsPerPage,
                  assureurId: this.assureur.id,
                })
                .subscribe(
                  (res1: HttpResponse<IFactureIndividuel[]>) => {
                    this.isLoading = false;
                    this.onSuccess(res1.body, res1.headers, pageToLoad, !dontNavigate);
                  },
                  (res1: HttpErrorResponse) => {
                    this.isLoading = false;
                    this.onError();
                  }
                );
            }
          },
          (res: HttpErrorResponse) => {
            this.onError();
          }
        );
      }
    }
  }

  ngOnInit(): void {
    // this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    this.userInfo = this.stateStorageService.getUserInfos();
    //this.handleNavigation();
    this.getTypeStructuresPrestataire();
    this.getRegions();
  }

  getRegions(): void {
    this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe((res: HttpResponse<ILocalite[]>) => {
      //  this.regions = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
      this.regions = res.body;
    });
  }

  getTypeStructuresPrestataire(): void {
    this.typeStructureService.findByCodeCategorie(this.CODE_CATEGORIE_PRESTATAIRE).subscribe((res: HttpResponse<ITypeStructure[]>) => {
      // this.typeStructures = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
      this.typeStructures = res.body;
    });
  }

  searchFactureGlobale(): void {
    if (this.localisationSearched === undefined || this.localisationSearched === null) {
      this.localisationSearched = 0;
    }

    if (this.typeStructureSearched === undefined || this.typeStructureSearched === null) {
      this.typeStructureSearched = 0;
    }

    if (this.numberSearched === undefined || this.numberSearched === null) {
      this.numberSearched = '';
    }

    if (this.dateFactureSearched === undefined || this.dateFactureSearched === null) {
      this.dateFactureSearched = '';
    }

    this.factIndivGens = [];

    const pageToLoad: number = this.page ?? 1;

    if (this.userInfo?.codeRoleMetier === 'ASSUREURCSU') {
      this.factureIndivGenService
        .findByMulticritereNC({
          numero: this.numberSearched,
          localisation: this.localisationSearched,
          typeStructure: this.typeStructureSearched,
          datefacture: this.dateFactureSearched,
          etat: EtatFactureIndiv.GENERE,
        })
        .subscribe((res: HttpResponse<IFactureIndividuel[]>) => {
          this.onSuccess(res.body, res.headers, pageToLoad, false);

          console.log(' this.factureIndivRecherchee', this.factureIndivRecherchee);
        });
    } else {
      if (this.numberSearched !== undefined && this.numberSearched !== '') {
        this.factureIndivGenService
          .findByNumero({
            numero: this.numberSearched,
            etat: EtatFactureIndiv.GENERE,
          })
          .subscribe(res => {
            this.factureIndivRecherchee = res.body;
            console.log(' this.factureIndivRecherchee', this.factureIndivRecherchee);
          });
      }
    }

    /* else {
      this.handleNavigation();
    } */
  }

  clear(): void {
    this.numberSearched = '';
    if (this.userInfo?.codeRoleMetier === 'ASSUREURCSU') {
      this.numberSearched = '';
      this.localisationSearched = undefined;
      this.typeStructureSearched = undefined;
      this.dateFactureSearched = '';
    }
    //this.loadPage();

    this.factIndivGens = [];

    this.factureIndivRecherchee = [];
  }

  trackId(index: number, item: IFactureIndividuel): any {
    return item.id;
  }

  protected onError(): void {
    this.ngbPaginationPage = this.page ?? 1;
  }

  protected handleNavigation(): void {
    combineLatest([this.activatedRoute.data, this.activatedRoute.queryParamMap]).subscribe(([data, params]) => {
      const page = params.get('page');
      const pageNumber = page !== null ? +page : 1;
      const sort = ['asc', 'desc'];
      //const sort = (params.get('sort') ?? data['defaultSort']).split(',');
      const predicate = sort[0];
      const ascending = sort[1] === 'asc';
      if (pageNumber !== this.page || predicate !== this.predicate || ascending !== this.ascending) {
        this.predicate = predicate;
        this.ascending = ascending;
        this.loadPage(pageNumber, true);
      }
    });
  }

  protected onSuccess(data: IFactureIndividuel[] | null, headers: HttpHeaders, page: number, navigate: boolean): void {
    this.totalItems = Number(headers.get('X-Total-Count'));
    console.log(' this.totalItems ', this.totalItems);
    this.page = page;
    if (navigate) {
      this.router.navigate(['/fact-indiv-gen'], {
        queryParams: {
          page: this.page,
          size: this.itemsPerPage,
          sort: this.predicate + ',' + (this.ascending ? 'asc' : 'desc'),
        },
      });
    }
    this.factIndivGens = data ?? [];
    for (let i = 0; i < this.factIndivGens.length; i++) {
      this.personnePhysiqueId = this.factIndivGens[i].personnePhysiqueId;
      //  console.log("this.factureIndividuels [i]",[i],this.factureIndividuels[i]?.personnePhysiqueId)
      console.log('(this.personnePhysiqueId', this.personnePhysiqueId);
      /*   if (this.personnePhysiqueId) {
        this.factureIndivGenService.findBen(this.personnePhysiqueId).subscribe((resben: HttpResponse<IBeneficiaire>) => {
          this.beneficiaire = resben.body;
          console.log('  this.Beneficiaires', this.beneficiaire);
        });
      } */
    }
    // this.factIndivGensRecherchees = data ?? [];
    console.log(' this.page', this.page);
    this.ngbPaginationPage = this.page;
  }
}

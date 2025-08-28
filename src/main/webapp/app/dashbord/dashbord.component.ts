import { Component, OnInit } from '@angular/core';
import { JhiAlertService, JhiParseLinks } from 'ng-jhipster';
import * as moment from 'moment';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { Subscription } from 'rxjs';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { IConvention } from 'app/entities/convention/convention.model';
import { ConventionService } from 'app/entities/convention/service/convention.service';
import { ITEMS_PER_PAGE } from 'app/config/pagination.constants';
import { Router } from '@angular/router';
import { BeneficiaireService } from 'app/entities/beneficiaireAjour/service/beneficiaire.service';
import { AdhesionService } from 'app/entities/adhesion/service/adhesion.service';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { CategorieTBService } from 'app/entities/type-beneficiaire/service/categorieTB.service';
import { IUserInfos } from 'app/shared/model/userInfos';
import { ILocalite } from 'app/shared/model/localite.model';
import { IDistrict } from 'app/shared/model/district.model';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { IdLibelleRegime } from 'app/shared/model/id-libelle-regime';
import { IIdLibelleTypeBeneficiaire } from 'app/shared/model/id-libelle-type_beneficiaire';
import { LocaliteService } from 'app/entities/localite';
import { FactGTraiteesService } from 'app/entities/fact-g-traitees/service/fact-g-traitees.service';
import { DashbordService } from './dashbord.service';
import { filter, map } from 'rxjs/operators';
import { IInfosDashboardMsd, InfosDashboardMsd } from 'app/shared/model/infos-dashboard-msd';
@Component({
  selector: 'jhi-dashbord',
  templateUrl: './dashbord.component.html',
  styleUrls: ['./dashbord.component.scss'],
})
export class DashbordComponent implements OnInit {
  /*isLoading = false;
  conventions?: IConvention[];
  listTypeBenef?: ITypeBeneficiaire[] = [];
  listTypeBenefLibelle?: string[] = [];
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;
  motCles!: string;
  nbreBeneficiaire: any;
  nbreBeneficiaireN: any;
  nbreGroupe: any;
  nbreFamille: any;
  nbreVillge: any;
  forfait: any;
  acte: any;
  nbClassique: any = 0;
  nbBsf: any = 0;
  nbAutre: any = 0;
  categorieTBsList?: ICategorieTB[] = [];

  idBsf?: number;
  idClassique?: number;

  constructor(
    //protected dashbordService: DashbordService,
    protected conventionService: ConventionService,
    protected router: Router,
    protected jhiparseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected stateStorageService: StateStorageService,
    protected beneficiaireService: BeneficiaireService,
    protected adhesionService: AdhesionService,
    protected typeBeneficiaiareService: TypeBeneficiaireService,
    protected categorieTBService: CategorieTBService
  ) {}

  ngOnInit(): void {
    this.getCategorieBeneficiaire();
    this.getStat();
    this.getListTypeBenef();

    this.loadPage();
  }

  getCategorieBeneficiaire(): void {
    this.categorieTBService.query().subscribe(res => {
      if (res.body) {
        this.categorieTBsList = res.body;
      }
    });
  }

  getListTypeBenef(): void {
    this.typeBeneficiaiareService
      .queryByStructureId({
        structureId: this.stateStorageService.getUserInfos().idStructure!,
      })
      .subscribe(
        res => {
          if (res.body) {
            this.listTypeBenef = res.body;
            this.getNbTypeBenefClassique('ok');
            this.getNbTypeBenefBsf('ok');
            this.getNbTypeBenefAutre();
          }
        },
        () => {
          this.listTypeBenef = [];
        }
      );
  }

  getNbTypeBenefAutre(): void {
    this.beneficiaireService
      .getNbTypeBenefByLibelleAutre(this.stateStorageService.getUserInfos().idStructure!, this.idBsf!, this.idClassique!)
      .subscribe(
        res => {
          this.nbAutre = res.body;
        },
        () => {
          console.log('1');

          return 0;
        }
      );
  }

  getNbTypeBenefClassique(libelleType: string): void {
    this.categorieTBsList?.forEach(e => {
      if (e.code?.toUpperCase().trim() === 'CLASSIQUE' || e.code?.toUpperCase().trim() === 'TB001') {
        this.idClassique = e.id;
        this.beneficiaireService.getNbTypeBenefByLibelle(this.stateStorageService.getUserInfos().idStructure!, e.id!).subscribe(
          res => {
            this.nbClassique = res.body;
          },
          () => {
            console.log('1');

            return 0;
          }
        );
      }
    });
  }

  getNbTypeBenefBsf(libelleType: string): void {
    this.categorieTBsList?.forEach(e => {
      if (e.code?.toUpperCase().trim() === 'BSF' || e.code?.toUpperCase().trim() === 'TB002') {
        this.idBsf = e.id;
        this.beneficiaireService.getNbTypeBenefByLibelle(this.stateStorageService.getUserInfos().idStructure!, e.id!).subscribe(
          res => {
            this.nbBsf = res.body;
          },
          () => {
            console.log('1');

            return 0;
          }
        );
      }
    });
  }

  getStat(): void {
    this.beneficiaireService.countBeneficiaire(this.stateStorageService.getUserInfos().idStructure!).subscribe((res: any) => {
      this.nbreBeneficiaire = res.body.length;
    });
    this.beneficiaireService.countBeneficiaireNonAJour(this.stateStorageService.getUserInfos().idStructure!).subscribe((res: any) => {
      this.nbreBeneficiaireN = res.body.length;
    });
    this.adhesionService.nbreAdesionFamile(this.stateStorageService.getUserInfos().idStructure!).subscribe((res: any) => {
      this.nbreFamille = res.body.length;
    });
    this.adhesionService.nbreAdesionGroupe(this.stateStorageService.getUserInfos().idStructure!).subscribe((res: any) => {
      this.nbreGroupe = res.body.length;
    });
    this.adhesionService.nbreAdesionVillage(this.stateStorageService.getUserInfos().idStructure!).subscribe((res: any) => {
      this.nbreVillge = res.body.length;
    });
    this.conventionService.findByForfait(this.stateStorageService.getUserInfos().idStructure!).subscribe((res: any) => {
      this.forfait = res.body.length;
    });
    this.conventionService.findByActe(this.stateStorageService.getUserInfos().idStructure!).subscribe((res: any) => {
      this.acte = res.body.length;
    });
  }

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.conventionService
      .findconvtermine({
        structureAssureurId: this.stateStorageService.getUserInfos().idStructure,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
      })
      .subscribe((res: HttpResponse<IConvention[]>) => {
        //console.log('res', res);
        this.isLoading = false;
        if (res.body) {
          this.conventions = res.body;
          console.log('  this.conventions', this.conventions);
        }
      });
  }

  trackId(index: number, item: IConvention): number {
    return item.id!;
  }
}*/

  isLoading = false;
  conventions?: IConvention[];
  listTypeBenef?: ITypeBeneficiaire[] = [];
  listTypeBenefLibelle?: string[] = [];
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;

  infosDashboard!: IInfosDashboardMsd;
  mois?: '';
  userInfo?: IUserInfos;
  trancheAge: any;
  typeGratuite: any;

  fromDate?: string;
  toDate?: string;
  regions?: ILocalite[] | null;
  departements?: ILocalite[] | null;

  districts?: IDistrict[] | null;

  totalPatient = 0;
  factureIndivs?: IFactureIndividuel[];
  allFactureGlobales?: IFactureGlobale[];
  nbreFacture?: number;
  montantTotalFacture?: number;
  moyenFactures: any;
  moyenFacturePatien: any;
  factureGlobales?: IFactureGlobale[];
  monyenFac?: number;

  factureEnvoye: any;
  factureTraitee: any;
  factureReglee: any;

  regimes?: IdLibelleRegime[];
  regime?: IdLibelleRegime;
  departement?: ILocalite;
  region?: ILocalite;
  //assureur?: IdLibelleStructure;
  codeDistrict?: string;
  typeBeneficiaires?: IIdLibelleTypeBeneficiaire[];
  typeBeneficiaire?: IIdLibelleTypeBeneficiaire;
  departementString?: string;
  regionString?: string;
  typeBeneficiaireString?: string;
  private CODE_REGION = 'RG';
  constructor(
    protected conventionService: ConventionService,
    protected router: Router,
    protected jhiparseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected stateStorageService: StateStorageService,
    protected beneficiaireService: BeneficiaireService,
    protected adhesionService: AdhesionService,
    protected typeBeneficiaiareService: TypeBeneficiaireService,
    protected categorieTBService: CategorieTBService,
    protected localiteService: LocaliteService,
    protected factGTraiteesService: FactGTraiteesService,
    protected dashbordService: DashbordService
  ) {}

  ngOnInit(): void {
    this.userInfo = this.stateStorageService.getUserInfos();
    this.infosDashboard = new InfosDashboardMsd();
    this.loadInfosDashboarFiltre();
    this.loadFactureTraitee();
    this.loadFactureNonTraitee();
    this.loadPage();
  }
  loadFactureTraitee(): void {
    this.dashbordService
      .getFactureTraite({
        structureId: this.userInfo?.idStructure,
      })
      .subscribe(
        (res1: HttpResponse<IFactureGlobale[]>) => {
          this.isLoading = false;
          this.infosDashboard.nbFactTraitees = res1.body?.length;
          console.log('res1.body', res1.body?.length);
        },
        (res1: HttpErrorResponse) => {
          this.isLoading = false;
        }
      );
  }

  loadFactureNonTraitee(): void {
    this.dashbordService
      .getFactureNonTraite({
        structureId: this.userInfo?.idStructure,
      })
      .subscribe(
        (res1: HttpResponse<IFactureGlobale[]>) => {
          this.isLoading = false;
          this.infosDashboard.nbFactNonTraitees = res1.body?.length;
          console.log('res1.body', res1.body?.length);
        },
        (res1: HttpErrorResponse) => {
          this.isLoading = false;
        }
      );
  }

  loadInfosDashboarFiltre(): void {
    this.allFactureGlobales = [];
    if (this.fromDate === undefined || this.fromDate === null) {
      this.fromDate = '';
    }

    if (this.toDate === undefined || this.toDate === null) {
      this.toDate = '';
    }
    //console.log(" this.userInfo?.idStructure!", this.userInfo!.idStructure!)

    this.dashbordService
      .getInfosDashboardMsd(this.userInfo!.idStructure!, this.fromDate, this.toDate)
      .subscribe((res: HttpResponse<IInfosDashboardMsd>) => {
        if (res.body) {
          this.infosDashboard = res.body;
          console.log(' this.infosDashboard ', this.infosDashboard);
        }
      });
  }

  reinitilisationValeur(): void {
    this.infosDashboard.nbBenefAjour = 0;
    this.infosDashboard.nbBenefNonAjour = 0;
    this.infosDashboard.nbAdhesionGroupe = 0;
    this.infosDashboard.nbAdhesionFamille = 0;
    this.infosDashboard.nbTBClassique = 0;
    this.infosDashboard.nbTBBSF = 0;
    this.infosDashboard.nbTBCEC = 0;
    this.infosDashboard.nbTBCmuEleve = 0;
    this.infosDashboard.nbTBCmuDaara = 0;
    this.infosDashboard.nbTBAutre = 0;
    this.infosDashboard.nbConvActe = 0;
    this.infosDashboard.nbConvForfait = 0;
  }

  recherche(): void {
    this.infosDashboard = new InfosDashboardMsd();
    this.reinitilisationValeur();
    this.loadInfosDashboarFiltre();
    this.loadFactureTraitee();
    this.loadFactureNonTraitee();
    // this.clear();
  }

  clear(): void {
    this.mois = undefined;
    this.departement = undefined;
    this.region = undefined;
    this.typeBeneficiaire = undefined;
    this.toDate = '';
    this.fromDate = '';
    this.codeDistrict = '';
    this.loadInfosDashboarFiltre();
  }
  getAllRegime(): void {
    this.conventionService.queryRegimeUdamIG().subscribe(res => {
      if (res.body) {
        this.regimes = res.body;
      }
    });
  }

  loadPage(page?: number, dontNavigate?: boolean): void {
    this.isLoading = true;
    const pageToLoad: number = page ?? this.page ?? 1;

    this.conventionService
      .findconvtermine({
        structureAssureurId: this.stateStorageService.getUserInfos().idStructure,
        page: pageToLoad - 1,
        size: this.itemsPerPage,
      })
      .subscribe((res: HttpResponse<IConvention[]>) => {
        console.log('res', res);
        this.isLoading = false;
        if (res.body) {
          this.conventions = res.body;
          console.log('  this.conventions', this.conventions);
        }
      });
  }

  trackId(index: number, item: IConvention): number {
    return item.id!;
  }

  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null);
  }

  protected onErrorRecherche(errorMessage: string): void {
    if (errorMessage === 'ERREUR_LISTE_ASSUREURS') {
      this.jhiAlertService.success('Une erreur est survenue lors de la récupération de la liste des bénéficiaires.', null);
    } else {
      this.jhiAlertService.error(errorMessage, null);
    }
  }
}

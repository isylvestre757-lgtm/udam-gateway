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
import { ICategorieTB } from 'app/shared/model/categorie-tb.model';
import { IInfosDashboardMsd, InfosDashboardMsd } from 'app/shared/model/infos-dashboard-msd';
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
import { IInfosDashboardGes, InfosDashboardGes } from 'app/shared/model/infos-dashboard-ges';
import { InfosDashboard } from 'app/shared/model/infos-dashboard';
@Component({
  selector: 'jhi-dashbord',
  templateUrl: './dashbordgest.component.html',
  styleUrls: ['./dashbord.component.scss'],
})
export class DashbordGestionnaireComponent implements OnInit {
  isLoading = false;
  page?: number;
  predicate!: string;
  ascending!: boolean;
  ngbPaginationPage = 1;
  totalItems = 0;
  itemsPerPage = ITEMS_PER_PAGE;

  infosDashboard!: IInfosDashboardGes;
  mois?: '';
  userInfo?: IUserInfos;
  trancheAge: any;
  typeGratuite: any;

  fromDate?: string;
  toDate?: string;
  regions?: ILocalite[] | null;
  departements?: ILocalite[] | null;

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
  nbMutuelle?: number;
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
    this.infosDashboard = new InfosDashboardGes();
    this.loadInfosDashboarFiltre();
    this.loadNbAssureur();
  }

  loadNbAssureur(): void {
    this.dashbordService.queryStructureFiltre(this.userInfo!.idStructure!).subscribe(
      (res1: HttpResponse<number>) => {
        this.isLoading = false;
        if (res1.body) {
          console.log('res1', res1.body);
          this.nbMutuelle = res1.body;
        }
      },
      (res1: HttpErrorResponse) => {
        this.isLoading = false;
      }
    );
  }

  loadInfosDashboarFiltre(): void {
    if (this.fromDate === undefined || this.fromDate === null) {
      this.fromDate = '';
    }

    if (this.toDate === undefined || this.toDate === null) {
      this.toDate = '';
    }
    //console.log(" this.userInfo?.idStructure!", this.userInfo!.idStructure!)

    this.dashbordService.getInfosDashboardGes(this.fromDate, this.toDate).subscribe((res: HttpResponse<IInfosDashboardGes>) => {
      if (res.body) {
        this.infosDashboard = res.body;
        console.log(' this.infosDashboard ', this.infosDashboard);
      }
    });
  }

  reinitilisationValeur(): void {
    this.infosDashboard.nbMutuelle = 0;
    this.infosDashboard.nbBenef = 0;
    this.infosDashboard.nbAdhesion = 0;
  }

  recherche(): void {
    this.infosDashboard = new InfosDashboardGes();
    this.reinitilisationValeur();
    this.loadNbAssureur();
    this.loadInfosDashboarFiltre();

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

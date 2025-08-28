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
import { IInfosDashboard, InfosDashboard } from 'app/shared/model/infos-dashboard';
import { IUserInfos } from 'app/shared/model/userInfos';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { IdLibelleRegime } from 'app/shared/model/id-libelle-regime';
import { IIdLibelleTypeBeneficiaire } from 'app/shared/model/id-libelle-type_beneficiaire';
import { FactGTraiteesService } from 'app/entities/fact-g-traitees/service/fact-g-traitees.service';
import { DashbordService } from './dashbord.service';
import { filter, map } from 'rxjs/operators';
import { LocaliteService } from 'app/entities/localite';
import { ILocalite } from 'app/shared/model/localite.model';
import { IDistrict } from 'app/shared/model/district.model';
@Component({
  selector: 'jhi-dashbord',
  templateUrl: './dashbordnc.component.html',
  styleUrls: ['./dashbord.component.scss'],
})
export class DashbordNiveauCentralComponent implements OnInit {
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

  infosDashboard!: IInfosDashboard;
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
    this.infosDashboard = new InfosDashboard();
    this.montantTotalFacture = 0;
    this.moyenFactures = 0;
    this.moyenFacturePatien = 0;
    this.totalPatient = 0;
    this.loadFactureGlobaleByCentralFiltre();
    this.loadTypeBeneficiaireInitiative();
    this.getRegions();
    this.getDistrict();
    /* this.loadAll();*/

    this.loadPage();
  }

  getRegions(): void {
    this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe(
      (res: HttpResponse<ILocalite[]>) => {
        if (res.body) {
          this.regions = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  getDepartementsByRegion(idRegion: number | undefined): void {
    console.log('idRegion', idRegion);
    if (idRegion) {
      this.localiteService.findLocalitesByRattachement(idRegion).subscribe(
        (res: HttpResponse<ILocalite[]>) => {
          if (res.body) {
            this.departements = res.body;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }
  }
  /*getDepartement(): void {
    this.localiteService.findLocalitesByRattachement(this.userInfo!.idRegion!).subscribe((res: HttpResponse<ILocalite[]>) => {
      //  this.regions = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
      this.departements = res.body;
    });
  }*/

  getDistrict(): void {
    this.localiteService.findDistrictByRegion(this.userInfo!.idRegion!).subscribe((res: HttpResponse<IDistrict[]>) => {
      //  this.regions = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
      this.districts = res.body;
    });
  }

  loadTypeBeneficiaireInitiative(): void {
    console.log('ok');
    this.dashbordService
      .findInfosTypeBeneficiaireInitiative()
      .pipe(
        filter((mayBeOk: HttpResponse<IIdLibelleTypeBeneficiaire[]>) => mayBeOk.ok),
        map((response: HttpResponse<IIdLibelleTypeBeneficiaire[]>) => response.body)
      )
      .subscribe(
        res => {
          if (res) {
            this.typeBeneficiaires = res;
            console.log('ok', res);
            if (this.typeBeneficiaires != null) {
              this.typeBeneficiaires.sort((a, b) => a.libelle!.localeCompare(b.libelle!));
            }
          }
        },
        (res: any) => this.onErrorRecherche(res.error.errorKey !== undefined ? res.error.errorKey : null)
      );
  }

  loadFactureGlobaleByCentralFiltre(): void {
    this.allFactureGlobales = [];
    /*let trancheAgeDebut: number;
    let trancheAgeFin: number;
    if (this.trancheAge !== null && !Number.isNaN(Number.parseInt(this.trancheAge, 10))) {
      trancheAgeDebut = (Number.parseInt(this.trancheAge, 10) - 1) * 4 + (Number.parseInt(this.trancheAge, 10) - 1);
      trancheAgeFin = trancheAgeDebut + 4;
    } else {
      trancheAgeDebut = 0;
      trancheAgeFin = 0;
    }*/

    if (this.fromDate === undefined || this.fromDate === null) {
      this.fromDate = '';
    }

    if (this.toDate === undefined || this.toDate === null) {
      this.toDate = '';
    }

    console.log('depart', this.departement, 'tb', this.typeBeneficiaire);

    if (this.departement) {
      this.departementString = this.departement.id?.toString();
    } else {
      this.departementString = '';
    }

    if (this.region) {
      this.regionString = this.region.id?.toString();
    } else {
      this.regionString = '';
    }

    if (this.typeBeneficiaire) {
      this.typeBeneficiaireString = this.typeBeneficiaire.id?.toString();
    } else {
      this.typeBeneficiaireString = '';
    }
    this.dashbordService
      .getInfosCentral(
        this.mois!,
        this.regionString!,
        this.departementString!,
        this.typeBeneficiaireString!,
        this.fromDate,
        this.toDate,
        `${this.codeDistrict ?? ''}`
      )
      .subscribe((res: HttpResponse<IInfosDashboard>) => {
        if (res.body) {
          this.infosDashboard = res.body;
          console.log(' this.infosDashboard ', this.infosDashboard?.nbreFacture);
        }
      });
  }

  reinitilisationValeur(): void {
    this.infosDashboard.montantTotal = 0;
    this.infosDashboard.montantMoyen = 0;
    this.infosDashboard.moyenneFactureParPatient = 0;
    this.infosDashboard.nbreFacture = 0;
    this.infosDashboard.nbreFactureEnTraitement = 0;
    this.infosDashboard.nbreFactureEnvoyee = 0;
    this.infosDashboard.nbreFactureReglee = 0;
    this.infosDashboard.nbreMoyenPatient = 0;
    this.infosDashboard.nbrePatient = 0;
  }

  recherche(): void {
    this.infosDashboard = new InfosDashboard();
    this.reinitilisationValeur();
    this.loadFactureGlobaleByCentralFiltre();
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
    this.loadFactureGlobaleByCentralFiltre();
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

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
import { OperationService } from 'app/entities/operation';
import { MutuelleService } from 'app/entities/mutuelle/service/mutuelle.service';
import { IOperation } from 'app/shared/model/operation.model';
import { ICompteStructure } from 'app/entities/compte-structure/compte-structure.model';
import { IMutuelle } from 'app/shared/model/mutuelle.model';
@Component({
  selector: 'jhi-dashbord',
  templateUrl: './indicateurMSD.component.html',
  styleUrls: ['./dashbord.component.scss'],
})
export class IndicateurMSDComponent implements OnInit {
  totalAdherents: any;
  totalBeneficiaires: any;
  totalAdherentsValides: any;
  totalAdherentsParJour: any;
  totalBenefAjour: any;
  totalRenouv: any;
  tauxPenetration: any;
  tauxCouverture: any;
  currentYear: any;
  currentDate?: string;
  idStructure: any;
  idTypeStructure: any;
  populationCible?: number;
  populationCouverte?: number;
  montantSubvention?: number;
  sumCotisation?: number;
  sumTotalFG?: number;
  currentAccount: any;
  operations?: IOperation[];
  error: any;
  success: any;
  eventSubscriber?: Subscription;
  routeData: any;
  links: any;
  totalItems: any;
  itemsPerPage: any;
  page: any;
  predicate: any;
  previousPage: any;
  reverse: any;

  listeCompteStructureBanques?: ICompteStructure[];
  listeCompteStructureCaisses?: ICompteStructure[];
  listeCompteStructureSubvention?: ICompteStructure[];
  soldeBanque?: number;
  soldeCaisse?: number;

  tauxRecouvrement: any;
  tauxSinistralite: any;

  factureGlobales?: IFactureGlobale[];
  mutuelle?: IMutuelle;

  constructor(
    //protected factureGlobaleService: FactureGlobaleService,
    protected operationService: OperationService,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected dashbordService: DashbordService,
    protected mutuelleService: MutuelleService,
    protected stateStorageService: StateStorageService
  ) {}

  ngOnInit(): void {
    this.soldeBanque = 0;
    this.soldeCaisse = 0;
    // this.populationCouverte=0;
    // this.populationCible=0;
    // this.totalRenouv =0;
    // this.totalBenef =0;
    // this.totalAdherents =0;
    // this.totalAdherentsParJour=0;
    // this.tauxPenetration = 0;
    // this.tauxCouverture = 0;
    this.idStructure = this.stateStorageService.getUserInfos().idStructure;
    this.idTypeStructure = this.stateStorageService.getUserInfos().idTypeStructure;
    console.log(
      'idStructure=',
      this.idStructure,
      ' Code Structure ',
      this.stateStorageService.getUserInfos().codeTypeStructure,
      this.idTypeStructure
    );
    this.loadMutuelle();
    this.currentYear = moment().year();
    // this.currentDate = moment().format("YYYY-MM-DD");
    // console.log(" date "+this.currentDate);
    this.loadTotalBeneficiaire(this.idStructure);
    this.loadTotalAdherant(this.idStructure);
    this.loadTotalAdherantValide(this.idStructure);
    this.loadTotalBeneficiaireAjour(this.idStructure);
    this.loadTotalRenouvellement(this.idStructure);
    this.loadTotalAdherantByJour(this.idStructure);
    this.loadLastOperation(this.idStructure);
    this.loadTauxRecouvrement(this.idStructure);
    this.loadSoldeBanque(this.idStructure);
    this.loadSoldeCaisse(this.idStructure);
    this.getSubvention(this.idStructure);
  }

  loadTotalAdherant(idStructure: number): void {
    // this.loadMutuelle(idStructure);
    console.log('Structure ', idStructure);
    this.dashbordService.queryAdherantByStructureByAnnee(idStructure).subscribe(res => {
      if (res.body != null) {
        this.totalAdherents = res.body;
        console.log('totalAAAA ==== ', this.totalAdherents);
      }
    });
  }
  loadTotalAdherantValide(idStructure: number): void {
    // this.loadMutuelle(idStructure);
    console.log('Structure ', idStructure);
    this.dashbordService.queryAdherantValideByStructure(idStructure).subscribe(res => {
      if (res.body != null) {
        this.totalAdherentsValides = res.body;
      }
    });
  }
  loadTotalBeneficiaire(idStructure: number): void {
    this.dashbordService.queryTotalBeneficiaireByStructure(idStructure).subscribe(res => {
      if (res.body != null) {
        this.totalBeneficiaires = res.body;
        if (this.totalBeneficiaires > 0) {
          this.tauxRecouvrement = (this.totalBenefAjour / this.totalBeneficiaires) * 100;
          this.tauxRecouvrement = this.tauxRecouvrement.toFixed(2);
        }
      }
    });
  }

  loadTotalAdherantByJour(idStructure: number): void {
    console.log('Structure ', idStructure);
    this.dashbordService.queryAdherantByStructureByJour(idStructure).subscribe(res => {
      if (res.body != null) {
        this.totalAdherentsParJour = res.body;
      }
    });
  }
  loadTotalBeneficiaireAjour(idStructure: number): void {
    this.dashbordService.queryTotalBeneficiaireAjour(idStructure).subscribe(res => {
      if (res.body != null) {
        this.totalBenefAjour = res.body;
        if (this.totalBeneficiaires > 0) {
          this.tauxRecouvrement = (this.totalBenefAjour / this.totalBeneficiaires) * 100;
          this.tauxRecouvrement = this.tauxRecouvrement.toFixed(2);
        }
      }
    });
  }

  loadTotalRenouvellement(idStructure: number): void {
    this.dashbordService.queryTotalRenouvellement(idStructure).subscribe(res => {
      if (res.body != null) {
        this.totalRenouv = res.body;
      }
    });
  }

  loadLastOperation(idStructure: string): void {
    this.operationService.queryLastOperation(idStructure).subscribe(
      (res: HttpResponse<IOperation[]>) => this.paginateOperations(res.body!, res.headers),
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  getSubvention(idStructure: number): void {
    this.dashbordService.querySubvention(idStructure).subscribe(res => {
      if (res.body != null) {
        this.listeCompteStructureSubvention = res.body;
        this.montantSubvention = this.listeCompteStructureSubvention[0].solde;
      }

      this.dashbordService.queryCotisationRecues(idStructure).subscribe(res1 => {
        //console.log("res3333",res.body)
        if (res1.body != null) {
          this.sumCotisation = res1.body.montantTotal;
        }

        this.dashbordService.queryCotisationRecues(idStructure).subscribe(res2 => {
          //console.log("res3333",res.body)
          if (res2.body != null) {
            this.sumCotisation = res2.body.montantTotal;
          }

          this.dashbordService.queryTotalFG(idStructure).subscribe(res3 => {
            //console.log("ddddddkkkk",res.body)
            if (res3.body != null) {
              this.sumTotalFG = res3.body;
            }
            console.log(' this.montantSubvention11&', this.montantSubvention, this.sumCotisation, this.sumTotalFG);

            if (this.montantSubvention! + this.sumCotisation! > 0) {
              this.tauxSinistralite = (this.sumTotalFG! / (this.sumCotisation! + this.montantSubvention!)) * 100;
              this.tauxSinistralite = this.tauxSinistralite.toFixed(2);
              console.log('this.tauxSinistralite', this.tauxSinistralite);
            }
          });
        });
      });
    });
  }

  /*loadAll() {
      this.factureGlobaleService
          .query({
              page: this.page - 1,
              size: this.itemsPerPage,
              sort: this.sort(),
              structureId: this.idStructure,
              etat: 'SAISIE'
          })
          .subscribe(
              (res: HttpResponse<IFactureGlobale[]>) => this.paginateFactureGlobales(res.body, res.headers),
              (res: HttpErrorResponse) => this.onError(res.message)
          );
  }*/

  /*protected paginateFactureGlobales(data: IFactureGlobale[], headers: HttpHeaders) {
      this.links = this.parseLinks.parse(headers.get('link'));
      this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
      this.factureGlobales = data;
  }*/

  /*sort():any {
      const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
      if (this.predicate !== 'id') {
          result.push('id');
      }
      return result;
  }*/

  loadMutuelle(): void {
    this.dashbordService.queryAdherantByStructureByAnnee(this.stateStorageService.getUserInfos().idStructure!).subscribe(res1 => {
      if (res1.body != null) {
        this.totalAdherents = res1.body;
        console.log('totalAAAA ==== ', this.totalAdherents);
      }
      this.dashbordService.queryMutuelleByStructure(this.stateStorageService.getUserInfos().idStructure!).subscribe(
        (res: HttpResponse<IMutuelle>) => {
          this.mutuelle = res.body!;
          //console.log('mutuelle', this.mutuelle);
          if (this.mutuelle !== null && this.mutuelle !== undefined) {
            this.populationCible = this.mutuelle.populationCible;
            this.populationCouverte = this.mutuelle.populationTotale;
            //console.log(" this.totalAdherentsBBB", this.totalAdherents)

            if (
              this.mutuelle.populationCible !== 0 &&
              this.mutuelle.populationCible !== null &&
              this.totalAdherents !== 0 &&
              this.totalAdherents !== null
            ) {
              this.tauxPenetration = (this.totalAdherents * 100) / this.populationCible!;
              console.log('this.tauxPenetration', this.tauxPenetration);
              this.tauxPenetration = Number.parseFloat(this.tauxPenetration).toFixed(3);
            } else {
              this.populationCible = 0;
            }
            if (
              this.mutuelle.populationTotale !== 0 &&
              this.mutuelle.populationTotale != null &&
              this.totalAdherents !== 0 &&
              this.totalAdherents !== null
            ) {
              this.tauxCouverture = (this.totalAdherents * 100) / this.populationCouverte!;
              this.tauxCouverture = Number.parseFloat(this.tauxCouverture).toFixed(3);
            } else {
              this.populationCouverte = 0;
            }
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    });
  }

  loadTauxRecouvrement(structureId: number): void {
    this.dashbordService.queryTauxRenouvelement(structureId).subscribe(
      (res: any) => {
        if (res.body !== null) {
          this.tauxRecouvrement = res.body;
          this.tauxRecouvrement = Number.parseFloat(this.tauxRecouvrement).toFixed(3);
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  loadSoldeCaisse(structureId: number): void {
    this.dashbordService.querySoldeCaisse(structureId).subscribe(
      (res: HttpResponse<ICompteStructure[]>) => {
        this.listeCompteStructureCaisses = res.body!;
        // console.log(this.listeCompteStructureCaisses);
        for (const e of this.listeCompteStructureCaisses) {
          // console.log("solde = ", e.solde);
          if (e.solde != null) {
            this.soldeCaisse! += e.solde;
          } else {
            this.soldeCaisse = 0;
          }
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  loadSoldeBanque(structureId: number): void {
    this.dashbordService.querySoldeBanque(structureId).subscribe(
      (res: HttpResponse<ICompteStructure[]>) => {
        this.listeCompteStructureBanques = res.body!;
        // console.log(this.listeCompteStructureBanques);
        for (const e of this.listeCompteStructureBanques) {
          // console.log("solde = ", e.solde);
          if (e.solde != null) {
            this.soldeBanque! += e.solde;
          } else {
            this.soldeBanque = 0;
          }
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null);
  }
  protected paginateOperations(data: IOperation[], headers: HttpHeaders): void {
    //this.links = this.parseLinks.parse(headers.get('link'));
    //this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
    this.operations = data;
  }
}

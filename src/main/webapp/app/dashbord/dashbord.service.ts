import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_SITFAC_URL, SERVER_API_GESTUDAM_URL, SERVER_API_ADMIN_URL, SERVER_API_FINANCE_URL } from 'app/app.constants';
import { createRequestOption } from 'app/core/request/request-util';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';
import { IUserTab } from 'app/shared/model/userTab.model';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IdLibelleRegime } from 'app/shared/model/id-libelle-regime';
import { IIdLibelleTypeBeneficiaire } from 'app/shared/model/id-libelle-type_beneficiaire';
import { IInfosDashboard } from 'app/shared/model/infos-dashboard';
import moment from 'moment';
import { IInfosDashboardMsd } from 'app/shared/model/infos-dashboard-msd';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { IInfosDashboardGes } from 'app/shared/model/infos-dashboard-ges';
import { IStructure } from 'app/shared/model/structure.model';
import { ICompteStructure } from 'app/entities/compte-structure/compte-structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IMutuelle } from 'app/shared/model/mutuelle.model';
import { IAdherantApi } from 'app/shared/model/adherantapi.model';
import { ICotisationPercuAvanceMontantTotal } from 'app/shared/model/cotisation-percue-avance-montal-total.model';

type EntityArrayResponseUserType = HttpResponse<IUserTab[]>;

type EntityArrayResponseType13 = HttpResponse<IIdLibelleTypeBeneficiaire[]>;
type EntityPrestataireResponseTypeInfosDashBoard = HttpResponse<IInfosDashboard>;
type EntityPrestataireResponseTypeInfosDashBoardMsd = HttpResponse<IInfosDashboardMsd>;
type EntityPrestataireResponseTypeInfosDashBoardGes = HttpResponse<IInfosDashboardGes>;
type EntityArrayResponseType = HttpResponse<IFactureGlobale[]>;
type EntityArrayResponseTypeStructure = HttpResponse<number>;

type EntityResponseType = HttpResponse<IAdherantApi>;
type EntityArrayResponseType1 = HttpResponse<IAdherantApi[]>;
type EntityMutuelleResponseType = HttpResponse<IMutuelle>;
type EntityStructureArrayResponseType = HttpResponse<IStructure[]>;

type EntityResponseUserType = HttpResponse<IUserTab>;
type EntityResponseDoubleType = HttpResponse<number>;

type EntityArrayResponseCompteStructureType = HttpResponse<ICompteStructure[]>;

type EntityTypeStrucutArrayResponseType = HttpResponse<ITypeStructure[]>;
type EntityTypeCotisationPercueStrucyureResponseType = HttpResponse<ICotisationPercuAvanceMontantTotal>;

@Injectable({
  providedIn: 'root',
})
export class DashbordService {
  public resourceUrlRegimeUdamIG = this.applicationConfigService.getEndpointForBackendAdmin('api/structures/getRegimes/AUDAMIG');
  public resourceTypeBeneficiaireInitiative = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaires/byInitiative'
  );

  public resourceUrlAllFactureGlobalFiltreSR = SERVER_API_SITFAC_URL + 'api/facture-globales/factures-globale-udam-sr/filtre';
  public resourceFactGlobTraiteUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/traite');
  public resourceFactGlobNonTraiteUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/nonTraite');
  public resourceUrlAllFactureGlobalFiltreCentral = SERVER_API_SITFAC_URL + 'api/facture-globales/factures-globale-udam-central/filtre';
  public resourceUrlInfosDashboardMsd = SERVER_API_GESTUDAM_URL + 'api/infoDashboardMsd/filtre';
  public resourceUrlInfosDashboardGes = SERVER_API_GESTUDAM_URL + 'api/infoDashboardGes/filtre';
  public resourceUrlStructureListAssureur = SERVER_API_ADMIN_URL + 'api/structures/list_assureurFiltre';
  public resourceTotalBeneficiaireByStructure = SERVER_API_GESTUDAM_URL + 'api/beneficiaires/structure/total-beneficiaire';
  public resourceAdherantValideByStructure = SERVER_API_GESTUDAM_URL + 'api/beneficiaires/structure/total-beneficiaire-valide';
  public resourceAdherantByStructure = SERVER_API_GESTUDAM_URL + 'api/adhesions/structure/totalAdherant';
  public resourceAdherantByStructureByAnnee = SERVER_API_GESTUDAM_URL + 'api/beneficiaires/structure/totalAnnee';
  public resourceAdherantByStructureByJour = SERVER_API_GESTUDAM_URL + 'api/beneficiaires/structure/totalJour';
  public resourceAdherantByStructureByMois = SERVER_API_GESTUDAM_URL + 'api/adhesions/structure/totalMois';
  public resourceTotalBeneficiaireAjour = SERVER_API_GESTUDAM_URL + 'api/cotisations/totalBeneficiaire';
  public resourceTotalRenouvellement = SERVER_API_GESTUDAM_URL + 'api/cotisations/totalRenouvellement';
  public resourceTauxRecouvrement = SERVER_API_GESTUDAM_URL + 'api/cotisations/tauxRecouvrement/structure';
  public resourceSumCotisationPercueStructure = SERVER_API_GESTUDAM_URL + 'api/cotisations/percues/structure';
  public resourceMutuelleUrl = SERVER_API_ADMIN_URL + 'api/mutuelles';
  public resourceUrlStructureFaitiere = SERVER_API_ADMIN_URL + 'api/structures/structurefaitieres';
  public resourceUrlStructureCodeTypeOrga = SERVER_API_ADMIN_URL + 'api/mutuelles/codeTypeOrganisation';

  public resourceUrltotalUsersByCategorie = SERVER_API_ADMIN_URL + 'api/affectations/totalUsersByCategorie';
  public resourceUrltotalUsersByCategorieByRegime = SERVER_API_ADMIN_URL + 'api/affectations/totalUsersByCategorieByRegime';

  public resourceUrltotalUsersJamaisConnecteByCategorie = SERVER_API_ADMIN_URL + 'api/affectations/totalUsersJamaisConnecteByCategorie';
  public resourceUrltotalUsersJamaisConnecteByCategorieByRegime =
    SERVER_API_ADMIN_URL + 'api/affectations/totalUsersJamaisConnecteByCategorieByRegime';

  public resourceUrltotalUsersDesactiveByCategorie = SERVER_API_ADMIN_URL + 'api/affectations/totalUsersDesactiveByCategorie';
  public resourceUrltotalUsersDesactiveByCategorieByRegime =
    SERVER_API_ADMIN_URL + 'api/affectations/totalUsersDesactiveByCategorieByRegime';

  public resourceUrltotalUserRecementConnecteByCategorie = SERVER_API_ADMIN_URL + 'api/affectations/totalUsersRecementConnecteByCategorie';
  public resourceUrltotalUserRecementConnecteByCategorieByRegime =
    SERVER_API_ADMIN_URL + 'api/affectations/totalUsersRecementConnecteByCategorieByRegime';

  public resourceUrlCategorieTab = SERVER_API_ADMIN_URL + 'api/affectations/categorie';
  public resourceUrlCategorieRegimeTab = SERVER_API_ADMIN_URL + 'api/affectations/categorie/regime';

  public resourceUrlStructureTypeOrga = SERVER_API_ADMIN_URL + 'api/structures/structureTypeOrga';

  public resourceUrlSoldeBanque = SERVER_API_FINANCE_URL + 'api/compte-structures/solde-banque';
  public resourceUrlSoldeCaisse = SERVER_API_FINANCE_URL + 'api/compte-structures/solde-caisse';
  public resourceUrlSubvention = SERVER_API_FINANCE_URL + 'api/compte-structures/subvention';

  public resourceUrlTypeStructure = SERVER_API_ADMIN_URL + 'api/type-structures/list';
  public resourceUrlTotalAdherantValideStructure = SERVER_API_GESTUDAM_URL + 'api/adhesions/structure/total-adherent-valide';
  public resourceUrlTotalAdherantStructure = SERVER_API_GESTUDAM_URL + 'api/adhesions/structure/totalAdherant';
  public resourceUrlTotalTitulaireAdherantStructure = SERVER_API_GESTUDAM_URL + 'api/adhesions/structure/totalTitulaireAdherant';
  public resourceUrlTotalAdherantStructureTypeBenef = SERVER_API_GESTUDAM_URL + 'api/adhesions/structure/typebenef/totalAdherant';
  public resourceUrlTotalFactureIndiv = SERVER_API_SITFAC_URL + 'api/facture-individuels/totalFactureIndiv-assureur';
  public resourceUrlTotalFactureGlobale = SERVER_API_SITFAC_URL + 'api/facture-globales/totalFactureGlobalAssureur';
  public resourceUrlMontantTotalFactureGlobale = SERVER_API_SITFAC_URL + 'api/facture-globales/SumMontant/assureur';
  public resourceUrlMontantTotalFacture = SERVER_API_SITFAC_URL + 'api/facture-individuels/assureur/montant-total';
  public resourceUrlMontantTotalFactureGlobaleAregle = SERVER_API_SITFAC_URL + 'api/facture-globales/assureur/montant-aregle';

  private header: HttpHeaders;

  constructor(
    protected http: HttpClient,
    private applicationConfigService: ApplicationConfigService,
    private authServerProvider: AuthServerProvider
  ) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  query(req?: any): Observable<HttpResponse<IdLibelleRegime[]>> {
    const options = createRequestOption(req);
    return this.http.get<IdLibelleRegime[]>(this.resourceUrlRegimeUdamIG, { params: options, observe: 'response' });
  }

  findInfosTypeBeneficiaireInitiative(): Observable<EntityArrayResponseType13> {
    return this.http.get<IIdLibelleTypeBeneficiaire[]>(`${this.resourceTypeBeneficiaireInitiative}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  getInfosSR(
    idRegion: number,
    mois: string,
    trancheAgeDebut: number,
    trancheAgeFin: number,
    departementId: string,
    typeBeneficiaireId: string,
    fromDate: string,
    toDate: string,
    codeDistrict: string
  ): Observable<EntityPrestataireResponseTypeInfosDashBoard> {
    //console.log("idRegion",idRegion,"mois",mois,"typeBeneficiaireId",typeBeneficiaireId,"departementId",departementId,"fromDate",fromDate,"toDate",toDate,"codeDistrict",codeDistrict)
    if (mois !== '') {
      mois = mois != null && moment(mois).isValid() ? moment(mois).format(DATE_FORMAT) : '';
    }
    if (fromDate !== '') {
      fromDate = fromDate != null && moment(fromDate).isValid() ? moment(fromDate).format(DATE_FORMAT) : '';
    }
    if (toDate !== '') {
      toDate = toDate != null && moment(toDate).isValid() ? moment(toDate).format(DATE_FORMAT) : '';
    }
    return this.http.get<IInfosDashboard>(
      `${this.resourceUrlAllFactureGlobalFiltreSR}?idRegion=${idRegion}&mois=${mois}&trancheAgeDebut=${trancheAgeDebut}&trancheAgeFin=${trancheAgeFin}&departementId=${departementId}&typeBeneficiaireId=${typeBeneficiaireId}&fromDate=${fromDate}&toDate=${toDate}&codeDistrict=${codeDistrict}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }
  getInfosCentral(
    mois: string,
    idRegion: string,
    departementId: string,
    typeBeneficiaireId: string,
    fromDate: string,
    toDate: string,
    codeDistrict: string
  ): Observable<EntityPrestataireResponseTypeInfosDashBoard> {
    //console.log("idRegion",idRegion,"mois",mois,"typeBeneficiaireId",typeBeneficiaireId,"departementId",departementId,"fromDate",fromDate,"toDate",toDate,"codeDistrict",codeDistrict)
    if (mois !== '') {
      mois = mois != null && moment(mois).isValid() ? moment(mois).format(DATE_FORMAT) : '';
    }
    if (fromDate !== '') {
      fromDate = fromDate != null && moment(fromDate).isValid() ? moment(fromDate).format(DATE_FORMAT) : '';
    }
    if (toDate !== '') {
      toDate = toDate != null && moment(toDate).isValid() ? moment(toDate).format(DATE_FORMAT) : '';
    }
    return this.http.get<IInfosDashboard>(
      `${this.resourceUrlAllFactureGlobalFiltreCentral}?mois=${mois}&idRegion=${idRegion}&departementId=${departementId}&typeBeneficiaireId=${typeBeneficiaireId}&fromDate=${fromDate}&toDate=${toDate}&codeDistrict=${codeDistrict}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  getInfosDashboardMsd(idStructure: number, fromDate: string, toDate: string): Observable<EntityPrestataireResponseTypeInfosDashBoardMsd> {
    //console.log("idRegion",idRegion,"mois",mois,"typeBeneficiaireId",typeBeneficiaireId,"departementId",departementId,"fromDate",fromDate,"toDate",toDate,"codeDistrict",codeDistrict)

    if (fromDate !== '') {
      fromDate = fromDate != null && moment(fromDate).isValid() ? moment(fromDate).format(DATE_FORMAT) : '';
    }
    if (toDate !== '') {
      toDate = toDate != null && moment(toDate).isValid() ? moment(toDate).format(DATE_FORMAT) : '';
    }
    return this.http.get<IInfosDashboardMsd>(
      `${this.resourceUrlInfosDashboardMsd}?idStructure=${idStructure}&fromDate=${fromDate}&toDate=${toDate}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  getInfosDashboardGes(fromDate: string, toDate: string): Observable<EntityPrestataireResponseTypeInfosDashBoardGes> {
    //console.log("idRegion",idRegion,"mois",mois,"typeBeneficiaireId",typeBeneficiaireId,"departementId",departementId,"fromDate",fromDate,"toDate",toDate,"codeDistrict",codeDistrict)

    if (fromDate !== '') {
      fromDate = fromDate != null && moment(fromDate).isValid() ? moment(fromDate).format(DATE_FORMAT) : '';
    }
    if (toDate !== '') {
      toDate = toDate != null && moment(toDate).isValid() ? moment(toDate).format(DATE_FORMAT) : '';
    }
    return this.http.get<IInfosDashboardGes>(`${this.resourceUrlInfosDashboardGes}?fromDate=${fromDate}&toDate=${toDate}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  getFactureTraite(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureGlobale[]>(this.resourceFactGlobTraiteUrl, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  getFactureNonTraite(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureGlobale[]>(this.resourceFactGlobNonTraiteUrl, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryStructureFiltre(structureId: number): Observable<EntityArrayResponseTypeStructure> {
    return this.http.get<number>(`${this.resourceUrlStructureListAssureur}/${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryAdherantValideByStructure(structureId: number): Observable<EntityArrayResponseType1> {
    return this.http.get<IAdherantApi[]>(`${this.resourceAdherantValideByStructure}?structureID=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryTotalBeneficiaireByStructure(structureId: number): Observable<EntityArrayResponseType1> {
    return this.http.get<IAdherantApi[]>(`${this.resourceTotalBeneficiaireByStructure}?structureID=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryAdherantByStructure(structureId: number): Observable<EntityArrayResponseType1> {
    return this.http.get<IAdherantApi[]>(`${this.resourceAdherantByStructure}?structureID=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryAdherantByStructureByAnnee(structureId: number): Observable<EntityArrayResponseType1> {
    return this.http.get<IAdherantApi[]>(`${this.resourceAdherantByStructureByAnnee}?structureID=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryAdherantByStructureByJour(structureId: number): Observable<EntityArrayResponseType1> {
    return this.http.get<IAdherantApi[]>(`${this.resourceAdherantByStructureByJour}?structureID=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryAdherantByStructureByMois(structureId: number, annee: number): Observable<EntityArrayResponseType1> {
    return this.http.get<IAdherantApi[]>(`${this.resourceAdherantByStructureByMois}?structureID=${structureId}&annee=${annee}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryTotalBeneficiaireAjour(structureId: number): Observable<EntityArrayResponseType1> {
    return this.http.get<IAdherantApi[]>(`${this.resourceTotalBeneficiaireAjour}?structureID=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryTotalRenouvellement(structureId: number): Observable<EntityArrayResponseType1> {
    return this.http.get<IAdherantApi[]>(`${this.resourceTotalRenouvellement}?structureID=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryMutuelleByStructure(idStructure: number): Observable<EntityMutuelleResponseType> {
    return this.http
      .get<IMutuelle>(`${this.resourceMutuelleUrl}/structure/${idStructure}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityMutuelleResponseType) => this.convertDateMutuelleFromServer(res)));
  }
  queryStructureMutuelleTypeOrga(idStructure: string, codeTypeOrga: string): any {
    const p = new HttpParams().set('idStructure', idStructure).set('codeTypeOrga', codeTypeOrga);
    return this.http.get(this.resourceUrlStructureTypeOrga, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  findListStructureByStructureFaitiere(structureId: number): Observable<EntityStructureArrayResponseType> {
    return this.http.get<IStructure[]>(`${this.resourceUrlStructureFaitiere}?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  getTotalUsersByCategorie(codeCategorie: string): Observable<any> {
    const p = new HttpParams().set('codeCategorie', codeCategorie);
    return this.http.get(this.resourceUrltotalUsersByCategorie, { headers: this.header, params: p, observe: 'response' });
  }

  getTotalUsersByCategorieByRegime(codeCategorie: string, codeRegime: string[]): Observable<any> {
    const p = new HttpParams().set('codeCategorie', codeCategorie).set('codeRegime', codeRegime.join(','));
    return this.http.get(this.resourceUrltotalUsersByCategorieByRegime, { headers: this.header, params: p, observe: 'response' });
  }

  getTotalUsersJamaisConnecteByCategorie(codeCategorie: string): Observable<any> {
    const p = new HttpParams().set('codeCategorie', codeCategorie);
    return this.http.get(this.resourceUrltotalUsersJamaisConnecteByCategorie, { headers: this.header, params: p, observe: 'response' });
  }

  getTotalUsersJamaisConnecteByCategorieByRegime(codeCategorie: string, codeRegime: string[]): Observable<any> {
    const p = new HttpParams().set('codeCategorie', codeCategorie).set('codeRegime', codeRegime.join(','));
    return this.http.get(this.resourceUrltotalUsersJamaisConnecteByCategorieByRegime, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  getTotalUsersRecementConnecteByCategorie(codeCategorie: string): Observable<any> {
    const p = new HttpParams().set('codeCategorie', codeCategorie);
    return this.http.get(this.resourceUrltotalUserRecementConnecteByCategorie, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  getTotalUsersRecementConnecteByCategorieByRegime(codeCategorie: string, codeRegime: string[]): Observable<any> {
    const p = new HttpParams().set('codeCategorie', codeCategorie).set('codeRegime', codeRegime.join(','));
    return this.http.get(this.resourceUrltotalUserRecementConnecteByCategorieByRegime, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  getTotalUsersDesactiveByCategorie(codeCategorie: string): Observable<any> {
    const p = new HttpParams().set('codeCategorie', codeCategorie);
    return this.http.get(this.resourceUrltotalUsersDesactiveByCategorie, { headers: this.header, params: p, observe: 'response' });
  }

  getTotalUsersDesactiveByCategorieByRegime(codeCategorie: string, codeRegime: string[]): Observable<any> {
    const p = new HttpParams().set('codeCategorie', codeCategorie).set('codeRegime', codeRegime.join(','));
    return this.http.get(this.resourceUrltotalUsersDesactiveByCategorieByRegime, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  queryAssureurByMotcles(motCles: string, req?: any): Observable<EntityArrayResponseUserType> {
    const options = createRequestOption(req);
    const p = new HttpParams().set('motcle', motCles).set('codeCategorie', 'ASSUREUR').set('page', options.toString());

    return this.http.get<IUserTab[]>(this.resourceUrlCategorieTab, { headers: this.header, params: p, observe: 'response' });
  }

  queryAssureurByRegimeByMotcles(
    motCles: string,
    codeCategorie: string,
    codeRegime: string[],
    req?: any
  ): Observable<EntityArrayResponseUserType> {
    const options = createRequestOption(req);
    const p = new HttpParams()
      .set('motcle', motCles)
      .set('codeCategorie', codeCategorie)
      .set('codeRegime', codeRegime.join(','))
      .set('page', options.toString());

    return this.http.get<IUserTab[]>(this.resourceUrlCategorieRegimeTab, { headers: this.header, params: p, observe: 'response' });
  }

  queryTauxRenouvelement(structureId: number): any {
    return this.http.get<any>(`${this.resourceTauxRecouvrement}?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  querySoldeBanque(structureId: number): Observable<EntityArrayResponseCompteStructureType> {
    return this.http.get<ICompteStructure[]>(`${this.resourceUrlSoldeBanque}?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  querySoldeCaisse(structureId: number): Observable<EntityArrayResponseCompteStructureType> {
    return this.http.get<ICompteStructure[]>(`${this.resourceUrlSoldeCaisse}?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findListStructureByTypeOrganisation(codeTypeOrga: string): Observable<EntityStructureArrayResponseType> {
    return this.http.get<IStructure[]>(`${this.resourceUrlStructureCodeTypeOrga}?codeTypeOrga=${codeTypeOrga}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryTypeStructure(structureId: any): Observable<EntityTypeStrucutArrayResponseType> {
    const p = new HttpParams().set('structureId', structureId);
    return this.http.get<ITypeStructure[]>(this.resourceUrlTypeStructure, {
      params: p,
      headers: this.header,
      observe: 'response',
    });
  }

  queryTotalAdherentStructure(structureId: number): Observable<EntityArrayResponseType1> {
    return this.http.get<IAdherantApi[]>(`${this.resourceUrlTotalAdherantStructure}?structureID=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryTotalAdherentValideStructure(structureId: number): Observable<EntityArrayResponseType1> {
    return this.http.get<IAdherantApi[]>(`${this.resourceUrlTotalAdherantValideStructure}?structureID=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryTotalTitulaireAdherentStructure(structureId: number): Observable<EntityArrayResponseType1> {
    return this.http.get<IAdherantApi[]>(`${this.resourceUrlTotalTitulaireAdherantStructure}?structureID=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryTotalAdherentStructureTypeBenef(structureId: number, typeBenef: string): Observable<EntityArrayResponseType1> {
    return this.http.get<IAdherantApi[]>(
      `${this.resourceUrlTotalAdherantStructureTypeBenef}?structureID=${structureId}&typeBenef=${typeBenef}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  queryTotalFactureIndiv(assureurId: number): any {
    return this.http.get<any>(`${this.resourceUrlTotalFactureIndiv}?assureurId=${assureurId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryTotalFactureGlobale(assureurId: number): any {
    return this.http.get<any>(`${this.resourceUrlTotalFactureGlobale}?assureurId=${assureurId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryMontantTotalFacture(assureurId: number): any {
    return this.http.get<any>(`${this.resourceUrlMontantTotalFacture}?assureurId=${assureurId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryMontantTotalFactureGlobaleAregle(assureurId: number): any {
    return this.http.get<any>(`${this.resourceUrlMontantTotalFactureGlobaleAregle}?assureurId=${assureurId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  querySubvention(structureId: number): Observable<EntityArrayResponseCompteStructureType> {
    return this.http.get<ICompteStructure[]>(`${this.resourceUrlSubvention}?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryCotisationRecues(structureId: number): Observable<EntityTypeCotisationPercueStrucyureResponseType> {
    return this.http.get<ICotisationPercuAvanceMontantTotal>(`${this.resourceSumCotisationPercueStructure}/${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryTotalFG(structureId: number): Observable<EntityResponseDoubleType> {
    return this.http.get<number>(`${this.resourceUrlMontantTotalFactureGlobale}?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  protected convertDateMutuelleFromServer(res: EntityMutuelleResponseType): EntityMutuelleResponseType {
    if (res.body) {
      //res.body.dateAgrement = res.body.dateAgrement != null ? moment(res.body.dateAgrement) : null;
    }
    return res;
  }
}

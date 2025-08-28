import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { getFactGIdentifier, IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';
import { AuthServerProvider } from '../../../core/auth/auth-jwt.service';
import { IFactureIndividuel } from '../../../shared/model/facture-individuel.model';
import { IBeneficiaire } from '../../beneficiaire/beneficiaire.model';
import { IIndicateur } from 'app/shared/model/indicateur.model';
import { IIdLibelleTypeBeneficiaire } from 'app/shared/model/id-libelle-type_beneficiaire';

export type EntityResponseType = HttpResponse<IFactureGlobale>;
export type EntityArrayResponseType = HttpResponse<IFactureGlobale[]>;
export type EntityResponseBeneficiaireType = HttpResponse<IBeneficiaire>;
type EntityArrayResponseIndivType = HttpResponse<IFactureIndividuel[]>;

@Injectable({ providedIn: 'root' })
export class FactGTraiteesService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/udam');
  public resourceUrlFactureGlobaleStructure = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/assureur');
  public resourceUrlTypeStructureCategorie = this.applicationConfigService.getEndpointForBackendAdmin('api/type-structures/categorie');
  public resourceUrlStructureCategorie = this.applicationConfigService.getEndpointForBackendAdmin('api/structures/categorie');
  public resourceTypePrestataireUrl = this.applicationConfigService.getEndpointForBackendAdmin('api/type-prestataires');
  public resourcePrestataireUrl = this.applicationConfigService.getEndpointForBackendAdmin('api/prestataires/type-prestataire');
  public resourcePrestataireRegionUrl = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/prestataires/type-prestataire/region'
  );
  public resourcePrestataireDepartementUrl = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/prestataires/type-prestataire/departement'
  );
  public resourcePrestataireTypeStructureRegionUrl = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/prestataires/type-structure/region'
  );
  public resourcePrestataireByRegionUrl = this.applicationConfigService.getEndpointForBackendAdmin('api/prestataires/region');
  public resourcePrestataireByTypeStructureUrl = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/prestataires/type-structure'
  );
  public resourceUrlFactureGlobalesFilter = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/filter');
  public resourceUrlFactureIndivsByFactureGlobale = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-individuels/udam/facture-globale'
  );
  public resourceUrlBeneficiaire = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires');
  public resourceUrlCoutFactGByRegion = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/countByRegionID');
  public resourceUrlFactGByRegionfilter = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-globales/indicateur/search'
  );
  public resourceUrlCountFactGTraitementByRegion = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-globales/traitement/countByRegionID'
  );

  public resourceUrlCountFactGRegleByRegion = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-globales/regle/countByRegionID'
  );

  private header: HttpHeaders;

  constructor(
    protected http: HttpClient,
    private authServerProvider: AuthServerProvider,
    private applicationConfigService: ApplicationConfigService
  ) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(factGTraitees: IFactureGlobale): Observable<EntityResponseType> {
    return this.http.post<IFactureGlobale>(this.resourceUrl, factGTraitees, { observe: 'response' });
  }

  update(factGTraitees: IFactureGlobale): Observable<EntityResponseType> {
    return this.http.put<IFactureGlobale>(`${this.resourceUrl}/${getFactGIdentifier(factGTraitees) as number}`, factGTraitees, {
      observe: 'response',
    });
  }

  partialUpdate(factGTraitees: IFactureGlobale): Observable<EntityResponseType> {
    return this.http.patch<IFactureGlobale>(`${this.resourceUrl}/${getFactGIdentifier(factGTraitees) as number}`, factGTraitees, {
      observe: 'response',
    });
  }

  getFactureIndivsByFactureGlobale(req?: any): Observable<EntityArrayResponseIndivType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureIndividuel[]>(`${this.resourceUrlFactureIndivsByFactureGlobale}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  getCountFactGlobaleByRegionId(req?: any): Observable<HttpResponse<number>> {
    const options = createRequestOption(req);
    return this.http.get<number>(`${this.resourceUrlCoutFactGByRegion}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  getCountFactGlobaleEnTraitementByRegionId(req?: any): Observable<HttpResponse<number>> {
    const options = createRequestOption(req);
    return this.http.get<number>(`${this.resourceUrlCountFactGTraitementByRegion}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  getindicFactGlobaleByRegionIdAndFilter(req: any): Observable<HttpResponse<IIndicateur>> {
    const options = createRequestOption(req);
    return this.http.get<IIndicateur>(`${this.resourceUrlFactGByRegionfilter}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  getCountFactGlobaleEnRegleByRegionId(req?: any): Observable<HttpResponse<number>> {
    const options = createRequestOption(req);
    return this.http.get<number>(`${this.resourceUrlCountFactGRegleByRegion}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IFactureGlobale>(`${this.resourceUrl}/${id}`, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  findBen(id: number): Observable<EntityResponseBeneficiaireType> {
    return this.http
      .get<IFactureGlobale>(`${this.resourceUrlBeneficiaire}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureGlobale[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  findFactureTraited(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IFactureGlobale[]>(this.resourceUrlFactureGlobaleStructure + '/traitedUdam', {
        params: options,
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  findByNumero(req?: any): Observable<EntityResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IFactureGlobale>(this.resourceUrl + '/numero', { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  addFactGTraiteesToCollectionIfMissing(
    factGTraiteesCollection: IFactureGlobale[],
    ...factGTraiteesToCheck: (IFactureGlobale | null | undefined)[]
  ): IFactureGlobale[] {
    const factGTraitees: IFactureGlobale[] = factGTraiteesToCheck.filter(isPresent);
    if (factGTraitees.length > 0) {
      const factGTraiteesCollectionIdentifiers = factGTraiteesCollection.map(factGTraiteesItem => getFactGIdentifier(factGTraiteesItem)!);
      const factGTraiteesToAdd = factGTraitees.filter(factGTraiteesItem => {
        const factGTraiteesIdentifier = getFactGIdentifier(factGTraiteesItem);
        if (factGTraiteesIdentifier == null || factGTraiteesCollectionIdentifiers.includes(factGTraiteesIdentifier)) {
          return false;
        }
        factGTraiteesCollectionIdentifiers.push(factGTraiteesIdentifier);
        return true;
      });
      return [...factGTraiteesToAdd, ...factGTraiteesCollection];
    }
    return factGTraiteesCollection;
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateDebut = res.body.dateDebut != null ? dayjs(res.body.dateDebut) : null;
      res.body.dateFin = res.body.dateFin != null ? dayjs(res.body.dateFin) : null;
      res.body.insertDate = res.body.insertDate != null ? dayjs(res.body.insertDate) : null;
      res.body.updateDate = res.body.updateDate != null ? dayjs(res.body.updateDate) : null;
      res.body.dateEmission = res.body.dateEmission != null ? dayjs(res.body.dateEmission) : null;
      res.body.dateReception = res.body.dateReception != null ? dayjs(res.body.dateReception) : null;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((factureGlobale: IFactureGlobale) => {
        factureGlobale.dateDebut = factureGlobale.dateDebut != null ? dayjs(factureGlobale.dateDebut) : null;
        factureGlobale.dateFin = factureGlobale.dateFin != null ? dayjs(factureGlobale.dateFin) : null;
        factureGlobale.insertDate = factureGlobale.insertDate != null ? dayjs(factureGlobale.insertDate) : null;
        factureGlobale.updateDate = factureGlobale.updateDate != null ? dayjs(factureGlobale.updateDate) : null;
        factureGlobale.dateEmission = factureGlobale.dateEmission != null ? dayjs(factureGlobale.dateEmission) : null;
        factureGlobale.dateReception = factureGlobale.dateReception != null ? dayjs(factureGlobale.dateReception) : null;
      });
    }
    return res;
  }
}

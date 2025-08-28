import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { getFactIIdentifier, IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { map } from 'rxjs/operators';
import { AuthServerProvider } from '../../../core/auth/auth-jwt.service';
import { IStructure } from '../../../shared/model/structure.model';
import { IPrestataire } from '../../../shared/model/prestataire.model';
import { IStructureTypeStructure } from '../../../shared/model/structure-type-structure.model';
import { IMutuelle } from '../../../shared/model/mutuelle.model';
import { IBeneficiaire } from '../../beneficiaire/beneficiaire.model';
import dayjs from 'dayjs';

export type EntityResponseType = HttpResponse<IFactureIndividuel>;
export type EntityResponseTypeNumber = HttpResponse<number>;
export type EntityArrayResponseTypeString = HttpResponse<string[]>;
export type EntityArrayResponseType = HttpResponse<IFactureIndividuel[]>;
export type EntityArrayResponseTypeStructure = HttpResponse<IStructure[]>;
export type EntityArrayResponseAssureur = HttpResponse<IMutuelle>;
export type EntityArrayPrestataireResponseType = HttpResponse<IPrestataire[]>;
export type EntityResponseBeneficiaireType = HttpResponse<IBeneficiaire>;

@Injectable({ providedIn: 'root' })
export class FactIndivGenService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-individuels');
  public resourceUrlUdam = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-individuels/udam');
  public resourceUrlNumero = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-individuels/numero');
  public resourceUrlMulticritere = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-individuels/multicritere');
  public resourceUrlTypeStructureByStructure = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/structure-type-structures/structure'
  );
  public resourceUrlStructure = this.applicationConfigService.getEndpointForBackendAdmin('api/structures');

  // public resourceSaisieManuelUrl = this.applicationConfigService.getEndpointForBackendSitfac( 'api/facture-globales/saisie-manuel');
  public resourceUrlFactureGlobaleStructure = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-globales/assureur/udam'
  );
  public resourceUrlTypeStructureCategorie = this.applicationConfigService.getEndpointForBackendAdmin('api/type-structures/categorie');
  public resourceUrlStructureCategorie = this.applicationConfigService.getEndpointForBackendAdmin('api/structures/categorie');

  public resourceTypePrestataireUrl = this.applicationConfigService.getEndpointForBackendAdmin('api/type-prestataires');
  public resourcePrestataireUrl = this.applicationConfigService.getEndpointForBackendAdmin('api/prestataires/type-prestataire');
  public resourcePrestataireRegionUrl = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/prestataires/type-prestataire/region'
  );

  public resourceAssureurUrl = this.applicationConfigService.getEndpointForBackendAdmin('api/mutuelles/structure');
  public resourceFactIndivGenUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-individuels/genere');

  public resourceFactIndivDetailUrl = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-individuels/facture-individueldetails'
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
  public resourceUrlFactureGlobalesFilter = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/udam/filter');
  public resourceUrlBeneficiaire = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires');
  public resourcePrestaUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-individuels-udam/print');
  public resourceUrlAllFactureIndivInitiativeGratuite = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-individuels/genere/gratuit'
  );

  private header: HttpHeaders;

  constructor(
    protected http: HttpClient,
    private authServerProvider: AuthServerProvider,
    private applicationConfigService: ApplicationConfigService
  ) {
    {
      this.header = new HttpHeaders()
        .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
        .set('Accept', 'application/json')
        .set('Content-Type', 'application/json');
    }
  }

  create(factIndivGen: IFactureIndividuel): Observable<EntityResponseType> {
    return this.http.post<IFactureIndividuel>(this.resourceUrl, factIndivGen, { observe: 'response' });
  }

  update(factIndivGen: IFactureIndividuel): Observable<EntityResponseType> {
    return this.http.put<IFactureIndividuel>(`${this.resourceUrl}/${getFactIIdentifier(factIndivGen) as number}`, factIndivGen, {
      observe: 'response',
    });
  }

  partialUpdate(factIndivGen: IFactureIndividuel): Observable<EntityResponseType> {
    return this.http.patch<IFactureIndividuel>(`${this.resourceUrl}/${getFactIIdentifier(factIndivGen) as number}`, factIndivGen, {
      observe: 'response',
    });
  }

  queryPrestataireRegionAndTypeStructure(typeStructureId: number, regionId: number): Observable<EntityArrayPrestataireResponseType> {
    return this.http.get<IPrestataire[]>(
      `${this.resourcePrestataireTypeStructureRegionUrl}?typeStructureId=${typeStructureId}&regionId=${regionId}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  getAllFactIndGratuit(req?: any): Observable<EntityArrayPrestataireResponseType> {
    return this.http.get<IFactureIndividuel[]>(`${this.resourceUrlAllFactureIndivInitiativeGratuite}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryPrestataireByTypeStructure(req: number): Observable<EntityArrayPrestataireResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IPrestataire[]>(`${this.resourcePrestataireByTypeStructureUrl}?typeStructureId=${req}`, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  queryTypeStructureByStructure(structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructureTypeStructure[]>(`${this.resourceUrlTypeStructureByStructure}?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryPrestataireByRegion(regionId: number): Observable<EntityArrayPrestataireResponseType> {
    return this.http.get<IPrestataire[]>(`${this.resourcePrestataireByRegionUrl}?regionId=${regionId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findPrestataireByCode(req?: any): Observable<EntityArrayResponseTypeStructure> {
    const options = createRequestOption(req);
    return this.http.get<IStructure[]>(this.resourceUrlStructure + '/prestataires/categorie', {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IFactureIndividuel>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  findByNumero(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureIndividuel[]>(this.resourceUrlNumero, { params: options, headers: this.header, observe: 'response' });
  }

  findByMulticritereNC(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureIndividuel[]>(this.resourceUrlMulticritere, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  getDetailFacture(id: number): Observable<EntityResponseType> {
    return this.http.get<IFactureIndividuel>(`${this.resourcePrestaUrl}?id=${id}`, { headers: this.header, observe: 'response' });
  }

  getFIGratuit(): Observable<EntityResponseTypeNumber> {
    return this.http.get<number>(`${this.resourceUrl}/countGratuit`, { headers: this.header, observe: 'response' });
  }

  getSumMontantFIGratuit(): Observable<EntityResponseTypeNumber> {
    return this.http.get<number>(`${this.resourceUrl}/sumMontantFIGratuit`, { headers: this.header, observe: 'response' });
  }

  getSumMontantTotalFI(): Observable<EntityResponseTypeNumber> {
    return this.http.get<number>(`${this.resourceUrl}/sumMontantTotalFI`, { headers: this.header, observe: 'response' });
  }

  getSumMontantTotalFIByRegion(regionId: number): Observable<EntityResponseTypeNumber> {
    return this.http.get<number>(`${this.resourceUrl}/sumMontantTotalFI/ByRegion?regionId=${regionId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  getCountpatientFIGratuit(): Observable<EntityResponseTypeNumber> {
    return this.http.get<number>(`${this.resourceUrl}/countpatientFIGratuit`, { headers: this.header, observe: 'response' });
  }

  getCountpatientFIGratuitByRegion(regionId: number): Observable<EntityResponseTypeNumber> {
    return this.http.get<number>(`${this.resourceUrl}/countpatientFIGratuit/ByRegion?regionId=${regionId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  getCountAllFacturesIndiv(): Observable<EntityResponseTypeNumber> {
    return this.http.get<number>(`${this.resourceUrl}/countAllFacturesIndiv`, { headers: this.header, observe: 'response' });
  }

  getCountAllFacturesIndivByRegion(regionId: number): Observable<EntityResponseTypeNumber> {
    return this.http.get<number>(`${this.resourceUrl}/countAllFacturesIndiv/ByRegion?regionId=${regionId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findBen(id: number): Observable<EntityResponseBeneficiaireType> {
    return this.http.get<IBeneficiaire>(`${this.resourceUrlBeneficiaire}/${id}`, { headers: this.header, observe: 'response' });
  }

  getFactureGenere(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureIndividuel[]>(this.resourceFactIndivGenUrl, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  /* getDetailFactureGenere(req?: any): Observable<EntityArrayResponseDetailType> {
    const options = createRequestOption(req);
    return this.http.get<IDetailFactureIndivPresta[]>(this.resourceFactIndivDetailUrl, { headers: this.header, params: options, observe: 'response' });

  } */

  findAssureurByStructure(structureId: number): Observable<EntityArrayResponseAssureur> {
    return this.http.get<IMutuelle>(`${this.resourceAssureurUrl}/${structureId}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureIndividuel[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.insertDate = res.body.insertDate != null ? dayjs(res.body.insertDate) : null;
      res.body.updateDate = res.body.updateDate != null ? dayjs(res.body.updateDate) : null;
      res.body.dateEmission = res.body.dateEmission != null ? dayjs(res.body.dateEmission) : null;
      res.body.dateReception = res.body.dateReception != null ? dayjs(res.body.dateReception) : null;
    }
    return res;
  }

  /* addFactIndivGenToCollectionIfMissing(
    factIndivGenCollection: IFactureIndividuel[],
    ...factIndivGensToCheck: (IFactureIndividuel | null | undefined)[]
  ): IFactureIndividuel[] {
    const factIndivGens: IFactureIndividuel[] = factIndivGensToCheck.filter(isPresent);
    if (factIndivGens.length > 0) {
      const factIndivGenCollectionIdentifiers = factIndivGenCollection.map(
        factIndivGenItem => getFactIIdentifier(factIndivGenItem)!
      );
      const factIndivGensToAdd = factIndivGens.filter(factIndivGenItem => {
        const factIndivGenIdentifier = getFactIIdentifier(factIndivGenItem);
        if (factIndivGenIdentifier == null || factIndivGenCollectionIdentifiers.includes(factIndivGenIdentifier)) {
          return false;
        }
        factIndivGenCollectionIdentifiers.push(factIndivGenIdentifier);
        return true;
      });
      return [...factIndivGensToAdd, ...factIndivGenCollection];
    }
    return factIndivGenCollection;
  }*/
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';

import { IStructureTypeStructure } from '../../../shared/model/structure-type-structure.model';
import { IStructure } from '../../../shared/model/structure.model';
import { IPrestataire } from '../../../shared/model/prestataire.model';
import { getFactGIdentifier, IFactureGlobale } from '../../../shared/model/facture-globale.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';
import { DATE_FORMAT } from 'app/config/input.constants';
import { IMutuelle } from 'app/shared/model/mutuelle.model';
import { IFactureImport } from 'app/shared/model/facture-import-model';
export type EntityResponseType = HttpResponse<IFactureGlobale>;
export type EntityArrayResponseType = HttpResponse<IFactureGlobale[]>;
export type EntityArrayResponseTypeStructure = HttpResponse<IStructure[]>;
type EntityArrayPrestataireResponseType = HttpResponse<IPrestataire[]>;
export type EntityArrayResponseAssureur = HttpResponse<IMutuelle>;

@Injectable({ providedIn: 'root' })
export class SaisieFactGService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/saisie-manuel');
  public resourceUrlImport = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/saisie-manuel/Import');
  public resourceUrlUdam = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/udam');

  public resourceUrlNumero = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/numero');
  public resourceUrlTypeStructureByStructure = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/structure-type-structures/structure'
  );
  public resourceUrlStructure = this.applicationConfigService.getEndpointForBackendAdmin('api/structures');

  // public resourceSaisieManuelUrl = this.applicationConfigService.getEndpointForBackendSitfac( 'api/facture-globales/saisie-manuel');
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
  public resourceUrlFactureGlobalesFilter = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/udam/filter');
  public resourceUrlFactureGlobalesFilterSR = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-globales/udam/filter/SR'
  );

  public resourceUrlFactureGlobalesFilterNC = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-globales/udam/filter/NC'
  );

  public resourceAssureurUrl = this.applicationConfigService.getEndpointForBackendAdmin('api/mutuelles/structure');
  public resourceFactGlobEnvUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/envoye');
  public resourceFactGlobEnvNCUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/envoye/niveauCentral');
  public resourceFactGlobRecepUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/receptionne');
  public resourceFactGlobRecepByRegionIdUrl = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-globales/receptionne/byRegionId'
  );
  public resourceFactGlobRecepByNiveauCentralUrl = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-globales/receptionne/niveauCentral'
  );
  public resourceFactGlobTraiteUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/traite');
  public resourceFactGlobTraiteByRegionUrl = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-globales/traite/byRegionId'
  );

  public resourceFactGlobTraiteNCUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/traite/NC');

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

  create(factureGlobale: IFactureGlobale): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(factureGlobale);
    return this.http
      .post<IFactureGlobale>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  createWithImport(factureGlobale: IFactureImport): Observable<EntityResponseType> {
    // const copy = this.convertDateFromClientImport(factureGlobale);
    return this.http.post<IFactureGlobale>(this.resourceUrlImport, factureGlobale, { headers: this.header, observe: 'response' });
  }

  update(saisieFactG: IFactureGlobale): Observable<EntityResponseType> {
    return this.http.put<IFactureGlobale>(`${this.resourceUrl}`, saisieFactG, {
      headers: this.header,
      observe: 'response',
    });
  }

  partialUpdate(saisieFactG: IFactureGlobale): Observable<EntityResponseType> {
    return this.http.patch<IFactureGlobale>(`${this.resourceUrl}/${getFactGIdentifier(saisieFactG) as number}`, saisieFactG, {
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IFactureGlobale>(`${this.resourceUrlUdam}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  findAssureurByStructure(structureId: number): Observable<EntityArrayResponseAssureur> {
    return this.http.get<IMutuelle>(`${this.resourceAssureurUrl}/${structureId}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureGlobale[]>(this.resourceUrlFactureGlobaleStructure, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryByRegionId(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureGlobale[]>(this.resourceFactGlobRecepByRegionIdUrl, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryByNiveauCentralId(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureGlobale[]>(this.resourceFactGlobRecepByNiveauCentralUrl, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  findByNumero(req?: any): Observable<EntityResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IFactureGlobale>(this.resourceUrlNumero, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  queryPrestataireByRegion(regionId: number): Observable<EntityArrayPrestataireResponseType> {
    return this.http.get<IPrestataire[]>(`${this.resourcePrestataireByRegionUrl}?regionId=${regionId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryPrestataire(idTypePrestataire: number): Observable<EntityArrayPrestataireResponseType> {
    return this.http.get<IPrestataire[]>(`${this.resourcePrestataireUrl}?idTypePrestataire=${idTypePrestataire}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryPrestataireDepartement(
    idTypePrestataire: number,
    idRegion: number,
    idDepartement: number
  ): Observable<EntityArrayPrestataireResponseType> {
    return this.http.get<IPrestataire[]>(
      `${this.resourcePrestataireDepartementUrl}?idTypePrestataire=${idTypePrestataire}&idRegion=${idRegion}&idDepartement=${idDepartement}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  findPrestataires(req?: any): Observable<EntityArrayResponseTypeStructure> {
    const options = createRequestOption(req);
    return this.http.get<IStructure[]>(this.resourceUrlStructure + '/prestataires', {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  querySearch(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IFactureGlobale[]>(this.resourceUrlFactureGlobalesFilter, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryPrestataireByTypeStructure(req: number): Observable<EntityArrayPrestataireResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IPrestataire[]>(`${this.resourcePrestataireByTypeStructureUrl}?typeStructureId=${req}`, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  queryTypeStructureByStructure(structureId: number): Observable<HttpResponse<IStructureTypeStructure[]>> {
    return this.http.get<IStructureTypeStructure[]>(`${this.resourceUrlTypeStructureByStructure}?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  getFactureEnvoye(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureGlobale[]>(this.resourceFactGlobEnvUrl, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  getFactureEnvoyeNiveauCentral(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureGlobale[]>(this.resourceFactGlobEnvNCUrl, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  getFactureReceptionne(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureGlobale[]>(this.resourceFactGlobRecepUrl, {
      headers: this.header,
      params: options,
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

  getFactureTraiteByRegionId(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureGlobale[]>(this.resourceFactGlobTraiteByRegionUrl, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  getFactureTraiteNC(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureGlobale[]>(this.resourceFactGlobTraiteNCUrl, {
      headers: this.header,
      params: options,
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

  queryPrestataireRegionAndTypeStructure(typeStructureId: number, regionId: number): Observable<EntityArrayPrestataireResponseType> {
    return this.http.get<IPrestataire[]>(
      `${this.resourcePrestataireTypeStructureRegionUrl}?typeStructureId=${typeStructureId}&regionId=${regionId}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  filterFactureGlobales(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IFactureGlobale[]>(this.resourceUrlFactureGlobalesFilter, {
        params: options,
        headers: this.header,
        observe: 'response',
      })

      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  filterFactureGlobalesSR(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IFactureGlobale[]>(this.resourceUrlFactureGlobalesFilterSR, {
        params: options,
        headers: this.header,
        observe: 'response',
      })

      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  filterFactureGlobalesNC(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IFactureGlobale[]>(this.resourceUrlFactureGlobalesFilterNC, {
        params: options,
        headers: this.header,
        observe: 'response',
      })

      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  addSaisieFactGToCollectionIfMissing(
    saisieFactGCollection: IFactureGlobale[],
    ...saisieFactGSToCheck: (IFactureGlobale | null | undefined)[]
  ): IFactureGlobale[] {
    const saisieFactGS: IFactureGlobale[] = saisieFactGSToCheck.filter(isPresent);
    if (saisieFactGS.length > 0) {
      const saisieFactGCollectionIdentifiers = saisieFactGCollection.map(saisieFactGItem => getFactGIdentifier(saisieFactGItem)!);
      const saisieFactGSToAdd = saisieFactGS.filter(saisieFactGItem => {
        const saisieFactGIdentifier = getFactGIdentifier(saisieFactGItem);
        if (saisieFactGIdentifier == null || saisieFactGCollectionIdentifiers.includes(saisieFactGIdentifier)) {
          return false;
        }
        saisieFactGCollectionIdentifiers.push(saisieFactGIdentifier);
        return true;
      });
      return [...saisieFactGSToAdd, ...saisieFactGCollection];
    }
    return saisieFactGCollection;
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

  /* protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    console.log("res.body",res.body)
    if (res.body) {
      //res.body.dateCreation = res.body.dateCreation ? dayjs(res.body.dateCreation) : undefined;
      // res.body.dateEnregistrement = res.body.dateEnregistrement ? dayjs(res.body.dateEnregistrement) : undefined;
      res.body.insertDate = res.body.insertDate ? dayjs(res.body.insertDate) : undefined;
    }
    return res;
  }*/

  /* protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateDebut = res.body.dateDebut != null ? dayjs(res.body.dateDebut) : null;
      res.body.dateFin = res.body.dateFin != null ? dayjs(res.body.dateFin) : null;
      res.body.insertDate = res.body.insertDate != null ? dayjs(res.body.insertDate) : null;
      res.body.updateDate = res.body.updateDate != null ? dayjs(res.body.updateDate) : null;
      res.body.dateEmission = res.body.dateEmission != null ? dayjs(res.body.dateEmission) : null;
      res.body.dateReception = res.body.dateReception != null ? dayjs(res.body.dateReception) : null;
    }
    return res;
  } */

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

  protected convertDateFromClient(factureGlobale: IFactureGlobale): IFactureGlobale {
    return Object.assign({}, factureGlobale, {
      // dateCreation: convention.dateCreation?.isValid() ? convention.dateCreation.toJSON() : undefined,
      // dateEnregistrement: convention.dateEnregistrement?.isValid() ? convention.dateEnregistrement.format(DATE_FORMAT) : undefined,
      dateInsert: factureGlobale.insertDate?.isValid() ? factureGlobale.insertDate.format(DATE_FORMAT) : undefined,
    });
  }
}

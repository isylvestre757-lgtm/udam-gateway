import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { DATE_FORMAT } from 'app/config/input.constants';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IConvention, getConventionIdentifier } from '../convention.model';
import { ICritereRechercheUnitePrestation } from 'app/shared/model/critere-recherche-unite-prestation.model';
import { IUnitePrestation } from 'app/shared/model/unite-prestation.model';
import { IStructure } from 'app/shared/model/structure.model';
import { InfosPrestataire } from 'app/shared/model/infos-prestataire';
import { IInfosSpecialite } from 'app/shared/model/infos-specialite';
import { IPrestataireLocalisation } from 'app/shared/model/prestataire-localisation';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { ICritereRecherchePaquetSoin } from '../../../shared/model/critere-recherche-paquet-soin.model';
import { IPaquetSoin } from '../../../shared/model/paquet-soin.model';
import { IStructureTypeStructure } from '../../../shared/model/structure-type-structure.model';
import { IPaquetSoinUnitePrestation } from '../../paquet-soin-service-offert/paquet-soin-unite-prestation.model';
import { ICritereRechercheForfait } from 'app/shared/model/critere-recherche-forfait.model';
import { IForfait } from 'app/shared/model/forfait.model';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { ICritereRecherchePrestation } from 'app/shared/model/critere-recherche-prestation.model';
import { IPrestation } from 'app/entities/forfait/prestation.model';
import { IConventionWithExclusion } from 'app/shared/model/convention-with-exclusion';
import { IdLibelleRegime } from 'app/shared/model/id-libelle-regime';

export type EntityResponseType = HttpResponse<IConvention>;
export type EntityResponseFormDataType = HttpResponse<File>;

export type EntityArrayResponseType = HttpResponse<IConvention[]>;
export type EntityArrayResponseStructureType = HttpResponse<IStructure[]>;
export type EntityArrayPrestataireResponseType = HttpResponse<InfosPrestataire[]>;
export type EntityArraySpecialiteResponseType = HttpResponse<IInfosSpecialite[]>;

export type EntityArrayResponseTypeUnitePrestation = HttpResponse<IUnitePrestation[]>;
export type EntityArrayResponseTypePrestation = HttpResponse<IPrestation[]>;
export type EntityArrayResponseTypePaquet = HttpResponse<IPaquetSoin[]>;
export type EntityArrayResponseTypeForfait = HttpResponse<IForfait[]>;
export type EntityArrayResponseTypePaquetService = HttpResponse<IPaquetSoinUnitePrestation[]>;
export type EntityPrestataireLocalisationResponseType = HttpResponse<IPrestataireLocalisation>;
export type EntityPrestataireResponseType = HttpResponse<IPrestataire>;
export type EntityResponseTypeStructure = HttpResponse<IStructure>;
export type EntityResponseTypeUnite = HttpResponse<IUnitePrestation>;

@Injectable({ providedIn: 'root' })
export class ConventionService {
  // public resourceUrl = this.applicationConfigService.getEndpointFor('api/conventions');
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/conventions');
  public resourceUrlconvtermine = this.applicationConfigService.getEndpointForBackendGestudam('api/findconvtermine');
  public resourceUrlAvecForfait = this.applicationConfigService.getEndpointForBackendGestudam('api/conventionAvecForfaits');
  public resourceUrlAvecActe = this.applicationConfigService.getEndpointForBackendGestudam('api/conventionAvecActes');

  public resourceUrlPrestataire = this.applicationConfigService.getEndpointForBackendGestudam('api/conventions/prestataires');
  public resourceUrlConvWithExclusion = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/conventionAvecActes/withPrestationExclus'
  );
  public resourceUrlConvWithExclusionGet = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/conventions/prestationsExclues'
  );
  public resourceUrlSearch = this.applicationConfigService.getEndpointForBackendGestudam('api/conventions/search');
  public resourceUrlSpecialitesPrestataire = this.applicationConfigService.getEndpointForBackendAdmin('api/specialites/prestataire/actif');

  public resourceUrlUnitePrestation = this.applicationConfigService.getEndpointForBackendAdmin('api/unite-prestations/ids');

  public resourceUrlPaquet = this.applicationConfigService.getEndpointForBackendGestudam('api/paquet-soins/ids');
  public resourceUrlForfait = this.applicationConfigService.getEndpointForBackendGestudam('api/forfaits/ids');
  public resourceUrlPaquetService = this.applicationConfigService.getEndpointForBackendGestudam('api/paquet-soin-unite-prestations/id');

  public resourceUrlUniteByPaquetService = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-unite-prestations/paquet-soin'
  );

  public resourceUrlStructure = this.applicationConfigService.getEndpointForBackendAdmin('api/structures');

  public resourceUrlDetailStructure = this.applicationConfigService.getEndpointForBackendAdmin('api/structures/detailsStructure');

  public resourceUrlDetailUnite = this.applicationConfigService.getEndpointForBackendAdmin('api/unite-prestations/details');

  public resourceUrlForfaitsByStructure = this.applicationConfigService.getEndpointForBackendGestudam('api/forfait/structure');

  public resourceUrlPaquetSoinsByStructure = this.applicationConfigService.getEndpointForBackendGestudam('api/paquet-soins/structure');

  public resourceUrlPaquetSoinsByTbStructure = this.applicationConfigService.getEndpointForBackendGestudam('api/paquet-soins/structureTB');

  public resourceUrlPrestatairead = this.applicationConfigService.getEndpointForBackendAdmin('api/prestataires');

  public resourceUrlPrestataireById = this.applicationConfigService.getEndpointForBackendAdmin('api/prestataires/prestataire');
  public resourceUrlTypeStructureByStructure = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/structure-type-structures/structure'
  );
  public resourcePrestataireByTypeStructureUrl = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/prestataires/type-structure'
  );
  public resourcePrestataireTypeStructureRegionUrl = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/prestataires/type-structure/region'
  );
  public resourcePrestataireTypeStructureDepartementUrl = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/prestataires/type-structure/departement'
  );
  public resourceUrlRegimeUdamIG = this.applicationConfigService.getEndpointForBackendAdmin('api/structures/getRegimes/AUDAMIG');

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
  queryRegimeUdamIG(req?: any): Observable<HttpResponse<IdLibelleRegime[]>> {
    const options = createRequestOption(req);
    return this.http.get<IdLibelleRegime[]>(this.resourceUrlRegimeUdamIG, { headers: this.header, params: options, observe: 'response' });
  }

  infosUnites(criteres: ICritereRechercheUnitePrestation): Observable<EntityArrayResponseTypeUnitePrestation> {
    return this.http.post<IUnitePrestation[]>(this.resourceUrlUnitePrestation, criteres, { headers: this.header, observe: 'response' });
  }

  infosPrestation(criteres: ICritereRecherchePrestation): Observable<EntityArrayResponseTypeUnitePrestation> {
    return this.http.post<IUnitePrestation[]>(this.resourceUrlUnitePrestation, criteres, { headers: this.header, observe: 'response' });
  }

  infosPaquets(criteres: ICritereRecherchePaquetSoin): Observable<EntityArrayResponseTypePaquet> {
    // console.log("critere8888s",this.http.post<IPaquetSoin[]>(this.resourceUrlPaquet, criteres, { headers: this.header, observe: 'response' }))
    return this.http.post<IPaquetSoin[]>(this.resourceUrlPaquet, criteres, { headers: this.header, observe: 'response' });
  }

  infosForfaits(criteres: ICritereRechercheForfait): Observable<EntityArrayResponseTypeForfait> {
    console.log('criteres', criteres);
    //  console.log("critere8888s",this.http.post<IForfait[]>(this.resourceUrlForfait, criteres, { headers: this.header, observe: 'response' }))
    return this.http.post<IForfait[]>(this.resourceUrlForfait, criteres, { headers: this.header, observe: 'response' });
  }

  queryForfaitsByStructure(req?: any): Observable<EntityArrayResponseTypeForfait> {
    const options = createRequestOption(req);
    return this.http.get<IForfait[]>(this.resourceUrlForfaitsByStructure, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryPaquetBenByStructure(req?: any): Observable<EntityArrayResponseTypePaquet> {
    const options = createRequestOption(req);
    return this.http.get<IPaquetSoin[]>(this.resourceUrlPaquetSoinsByStructure, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryPaquetBenByTbAndStructure(req?: any): Observable<EntityArrayResponseTypePaquet> {
    const options = createRequestOption(req);
    return this.http.get<IPaquetSoin[]>(this.resourceUrlPaquetSoinsByTbStructure, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryUniteByPaquet(req?: any): Observable<EntityArrayResponseTypePaquetService> {
    const options = createRequestOption(req);
    return this.http.get<IPaquetSoinUnitePrestation[]>(this.resourceUrlUniteByPaquetService, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  findconvtermine(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IConvention[]>(this.resourceUrlconvtermine, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  infosPaquetUnites(req?: any): Observable<EntityArrayResponseTypePaquetService> {
    const options = createRequestOption(req);
    return this.http.get<IPaquetSoinUnitePrestation[]>(this.resourceUrlPaquetService, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }
  findPrestataires(req?: any): Observable<EntityArrayResponseStructureType> {
    const options = createRequestOption(req);
    return this.http.get<IStructure[]>(this.resourceUrlStructure + '/prestataires', {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  findUniteById(idUnite: number): Observable<EntityResponseTypeUnite> {
    return this.http.get<IUnitePrestation>(this.resourceUrlDetailUnite + `/${idUnite}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findStructureById(req?: any): Observable<EntityResponseTypeStructure> {
    const options = createRequestOption(req);
    return this.http.get<IStructure>(this.resourceUrlDetailStructure, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  findPrestataireByCode(req?: any): Observable<EntityArrayResponseStructureType> {
    const options = createRequestOption(req);
    return this.http.get<IStructure[]>(this.resourceUrlStructure + '/prestataires/categorie', {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  querySearch(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IConvention[]>(this.resourceUrlSearch, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  findPrestataire(structureId: number, codeTypePrestataire: string): Observable<EntityArrayPrestataireResponseType> {
    return this.http.get<InfosPrestataire[]>(
      `${this.resourceUrlPrestataire}?structureId=${structureId}&codeTypePrestataire=${codeTypePrestataire}`,
      { headers: this.header, observe: 'response' }
    );
  }

  findPrestataireById(prestataireId: number): Observable<EntityPrestataireLocalisationResponseType> {
    return this.http.get<IPrestataireLocalisation>(`${this.resourceUrlPrestataireById}/${prestataireId}`, {
      headers: this.header,
      observe: 'response',
    });
  }
  findByForfait(structureId: number): Observable<any> {
    return this.http.get<IConvention[]>(`${this.resourceUrl}/forfaitaire?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }
  findByActe(structureId: number): Observable<any> {
    return this.http.get<IConvention[]>(`${this.resourceUrl}/acte?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }
  findPrestataireConvById(id: number): Observable<EntityPrestataireResponseType> {
    return this.http.get<IPrestataire>(`${this.resourceUrlPrestatairead}/${id}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findSpecialitesByPrestataire(prestataireId: number): Observable<EntityArraySpecialiteResponseType> {
    return this.http.get<IInfosSpecialite[]>(`${this.resourceUrlSpecialitesPrestataire}/${prestataireId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  /*create(convention: IConvention): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(convention);
    return this.http
      .post<IConvention>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(convention: IConvention): Observable<EntityResponseType> {
    // const copy = this.convertDateFromClient(convention);
    return this.http
      .put<IConvention>(`${this.resourceUrl}/${getConventionIdentifier(convention) as number}`, convention, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }*/

  createF(conventionAvecForfait: IConvention): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(conventionAvecForfait);
    return this.http
      .post<IConvention>(this.resourceUrlAvecForfait, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  updateF(conventionAvecForfait: IConvention): Observable<EntityResponseType> {
    // const copy = this.convertDateFromClient(convention);
    return this.http
      .put<IConvention>(
        `${this.resourceUrlAvecForfait}/${getConventionIdentifier(conventionAvecForfait) as number}`,
        conventionAvecForfait,
        {
          headers: this.header,
          observe: 'response',
        }
      )
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  createA(conventionAvecActes: IConvention): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(conventionAvecActes);
    return this.http
      .post<IConvention>(this.resourceUrlAvecActe, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  createAWithExclusion(convention: IConventionWithExclusion): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(convention);
    return this.http
      .post<IConvention>(this.resourceUrlConvWithExclusion, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  getConvExclusion(conventionId: number): Observable<HttpResponse<IPrestation[]>> {
    //const copy = this.convertDateFromClient(conventionId);
    return this.http
      .get<IPrestation[]>(`${this.resourceUrlConvWithExclusionGet}?conventionId=${conventionId}`, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: HttpResponse<IPrestation[]>) => res));
  }

  updateA(conventionAvecActes: IConvention): Observable<EntityResponseType> {
    // const copy = this.convertDateFromClient(convention);
    return this.http
      .put<IConvention>(`${this.resourceUrlAvecActe}/${getConventionIdentifier(conventionAvecActes) as number}`, conventionAvecActes, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(convention: IConvention): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(convention);
    return this.http
      .patch<IConvention>(`${this.resourceUrl}/${getConventionIdentifier(convention) as number}`, copy, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IConvention>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IConvention[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryTypeStructureByStructure(structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructureTypeStructure[]>(`${this.resourceUrlTypeStructureByStructure}?structureId=${structureId}`, {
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

  queryPrestataireRegionAndTypeStructure(typeStructureId: number, regionId: number): Observable<EntityArrayPrestataireResponseType> {
    return this.http.get<IPrestataire[]>(
      `${this.resourcePrestataireTypeStructureRegionUrl}?typeStructureId=${typeStructureId}&regionId=${regionId}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }
  queryPrestataireDepartementAndTypeStructure(
    typeStructureId: number,
    departementId: number
  ): Observable<EntityArrayPrestataireResponseType> {
    return this.http.get<IPrestataire[]>(
      `${this.resourcePrestataireTypeStructureDepartementUrl}?typeStructureId=${typeStructureId}&departementId=${departementId}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  addConventionToCollectionIfMissing(
    conventionCollection: IConvention[],
    ...conventionsToCheck: (IConvention | null | undefined)[]
  ): IConvention[] {
    const conventions: IConvention[] = conventionsToCheck.filter(isPresent);
    if (conventions.length > 0) {
      const conventionCollectionIdentifiers = conventionCollection.map(conventionItem => getConventionIdentifier(conventionItem)!);
      const conventionsToAdd = conventions.filter(conventionItem => {
        const conventionIdentifier = getConventionIdentifier(conventionItem);
        if (conventionIdentifier == null || conventionCollectionIdentifiers.includes(conventionIdentifier)) {
          return false;
        }
        conventionCollectionIdentifiers.push(conventionIdentifier);
        return true;
      });
      return [...conventionsToAdd, ...conventionCollection];
    }
    return conventionCollection;
  }

  protected convertDateFromClient(convention: IConvention): IConvention {
    return Object.assign({}, convention, {
      // dateCreation: convention.dateCreation?.isValid() ? convention.dateCreation.toJSON() : undefined,
      // dateEnregistrement: convention.dateEnregistrement?.isValid() ? convention.dateEnregistrement.format(DATE_FORMAT) : undefined,
      dateInsert: convention.dateInsert?.isValid() ? convention.dateInsert.format(DATE_FORMAT) : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      // res.body.dateCreation = res.body.dateCreation ? dayjs(res.body.dateCreation) : undefined;
      // res.body.dateEnregistrement = res.body.dateEnregistrement ? dayjs(res.body.dateEnregistrement) : undefined;
      res.body.dateInsert = res.body.dateInsert ? dayjs(res.body.dateInsert) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((convention: IConvention) => {
        //  convention.dateCreation = convention.dateCreation ? dayjs(convention.dateCreation) : undefined;
        //  convention.dateEnregistrement = convention.dateEnregistrement ? dayjs(convention.dateEnregistrement) : undefined;
        convention.dateInsert = convention.dateInsert ? dayjs(convention.dateInsert) : undefined;
      });
    }
    return res;
  }
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';
import { isPresent } from 'app/core/util/operators';
import { DATE_FORMAT } from 'app/config/input.constants';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IInfosTypeBeneficiaire } from 'app/shared/model/infos-type-beneficiaire.model';
import { getTypeBeneficiaireIdentifier, ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { IInfosTypeBeneficiairePaquetSoin } from 'app/shared/model/infos-type-beneficiaire-paquet-soin.model';
export type EntityResponseType = HttpResponse<ITypeBeneficiaire>;
export type EntityArrayResponseType = HttpResponse<ITypeBeneficiaire[]>;
export type EntityArrayResponseInfosTypeBenType = HttpResponse<ITypeBeneficiaire[]>;
export type EntityArrayResponseTypePaquetSoin = HttpResponse<IInfosTypeBeneficiairePaquetSoin[]>;
@Injectable({ providedIn: 'root' })
export class TypeBeneficiaireService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/type-beneficiaires');
  public resourceUrlSearch = this.applicationConfigService.getEndpointForBackendGestudam('api/type-beneficiaires/search');
  public resourceUrlBylibelle = this.applicationConfigService.getEndpointForBackendGestudam('api/type-beneficiaires/byLibelle');
  public resourceUrlBylibelleGetOne = this.applicationConfigService.getEndpointForBackendGestudam('api/type-beneficiaires/byLibelleOne');
  public resourceUrlByStructureId = this.applicationConfigService.getEndpointForBackendGestudam('api/type-beneficiaires/byStructureId');
  // public resourceUrlForfaits = this.applicationConfigService.getEndpointForBackendGestudam('api/forfait');

  public resourceUrlPaquets = this.applicationConfigService.getEndpointForBackendGestudam('api/paquet-soins');
  public resourceUrlPaquetsBystructure = this.applicationConfigService.getEndpointForBackendGestudam('api/paquet-soins/structure');
  public resourceUrlTypeStructureByStructure = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/structure-type-structures/structure'
  );
  private header: HttpHeaders;

  constructor(
    protected http: HttpClient,
    private authServerProvider: AuthServerProvider,
    private applicationConfigService: ApplicationConfigService
  ) {
    // alert(this.authServerProvider.getToken());
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(typeBeneficiaire: IInfosTypeBeneficiaire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(typeBeneficiaire);
    return this.http
      .post<ITypeBeneficiaire>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  queryTypeStructureByStructure(structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructureTypeStructure[]>(`${this.resourceUrlTypeStructureByStructure}?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryPaquets(req?: any): Observable<EntityArrayResponseTypePaquetSoin> {
    const options = createRequestOption(req);
    return this.http.get<IInfosTypeBeneficiairePaquetSoin[]>(this.resourceUrlPaquets, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryPaquetByStructures(req?: any): Observable<EntityArrayResponseTypePaquetSoin> {
    const options = createRequestOption(req);
    return this.http.get<IInfosTypeBeneficiairePaquetSoin[]>(this.resourceUrlPaquetsBystructure, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  /*update(typeBeneficiaire: IInfosTypeBeneficiaire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(typeBeneficiaire);
    console.log('dans update');
    return this.http
      .put<ITypeBeneficiaire>(`${this.resourceUrl}/${typeBeneficiaire.id as number}`, copy, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }*/

  update(typeBeneficiaire: IInfosTypeBeneficiaire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(typeBeneficiaire);
    console.log('dans update');
    return this.http
      .put<ITypeBeneficiaire>(`${this.resourceUrl}/${typeBeneficiaire.id as number}`, copy, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  queryTypeBeneficiaireByTypeStructure(typeStructureId: number): Observable<EntityArrayResponseInfosTypeBenType> {
    return this.http.get<ITypeBeneficiaire[]>(`${this.resourceUrl}?typeStructureId=${typeStructureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryTypeBeneficiaireByStructureId(typeStructureId: number): Observable<EntityArrayResponseInfosTypeBenType> {
    return this.http.get<ITypeBeneficiaire[]>(`${this.resourceUrl}?typeStructureId=${typeStructureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  partialUpdate(typeBeneficiaire: ITypeBeneficiaire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(typeBeneficiaire);
    return this.http
      .patch<ITypeBeneficiaire>(`${this.resourceUrl}/${getTypeBeneficiaireIdentifier(typeBeneficiaire) as number}`, copy, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ITypeBeneficiaire>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ITypeBeneficiaire[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  querySearch(req: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ITypeBeneficiaire[]>(this.resourceUrlSearch, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  querySearchByLibelle(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ITypeBeneficiaire[]>(this.resourceUrlBylibelle, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  getTypeBeneficiaireByStructureAndLibelle(structure: number, libelle: string): Observable<EntityResponseType> {
    //const options = createRequestOption(req);
    return this.http
      .get<ITypeBeneficiaire>(`${this.resourceUrlBylibelleGetOne}?structureId=${structure}&motCles=${libelle}`, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  queryByStructureId(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypeBeneficiaire[]>(this.resourceUrlByStructureId, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  addTypeBeneficiaireToCollectionIfMissing(
    typeBeneficiaireCollection: ITypeBeneficiaire[],
    ...typeBeneficiairesToCheck: (ITypeBeneficiaire | null | undefined)[]
  ): ITypeBeneficiaire[] {
    const typeBeneficiaires: ITypeBeneficiaire[] = typeBeneficiairesToCheck.filter(isPresent);
    if (typeBeneficiaires.length > 0) {
      const typeBeneficiaireCollectionIdentifiers = typeBeneficiaireCollection.map(
        typeBeneficiaireItem => getTypeBeneficiaireIdentifier(typeBeneficiaireItem)!
      );
      const typeBeneficiairesToAdd = typeBeneficiaires.filter(typeBeneficiaireItem => {
        const typeBeneficiaireIdentifier = getTypeBeneficiaireIdentifier(typeBeneficiaireItem);
        if (typeBeneficiaireIdentifier == null || typeBeneficiaireCollectionIdentifiers.includes(typeBeneficiaireIdentifier)) {
          return false;
        }
        typeBeneficiaireCollectionIdentifiers.push(typeBeneficiaireIdentifier);
        return true;
      });
      return [...typeBeneficiairesToAdd, ...typeBeneficiaireCollection];
    }
    return typeBeneficiaireCollection;
  }

  protected convertDateFromClient(typeBeneficiaire: ITypeBeneficiaire): ITypeBeneficiaire {
    return Object.assign({}, typeBeneficiaire, {
      dateEnregistrement: typeBeneficiaire.dateEnregistrement?.isValid()
        ? typeBeneficiaire.dateEnregistrement.format(DATE_FORMAT)
        : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateEnregistrement = res.body.dateEnregistrement ? dayjs(res.body.dateEnregistrement) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((typeBeneficiaire: ITypeBeneficiaire) => {
        typeBeneficiaire.dateEnregistrement = typeBeneficiaire.dateEnregistrement ? dayjs(typeBeneficiaire.dateEnregistrement) : undefined;
      });
    }
    return res;
  }
}

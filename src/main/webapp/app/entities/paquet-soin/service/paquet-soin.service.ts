import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { DATE_FORMAT } from 'app/config/input.constants';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IPaquetSoin, getPaquetSoinIdentifier } from '../paquet-soin.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IInfosPaquetSoinUnitePrestation } from 'app/shared/model/infos-paquet-soin-unite-prestation.model';
import { IInfosPaquetSoin } from 'app/shared/model/infos-paquet-soin.model';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { IUnitePrestation } from 'app/shared/model/unite-prestation.model';

export type EntityResponseType = HttpResponse<IPaquetSoin>;
export type EntityArrayResponseType = HttpResponse<IPaquetSoin[]>;
export type EntityArrayResponseTypeUnite = HttpResponse<IUnitePrestation[]>;

export type EntityArrayResponseTypeUnitePrestation = HttpResponse<IInfosPaquetSoinUnitePrestation[]>;

@Injectable({ providedIn: 'root' })
export class PaquetSoinService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/paquet-soins');
  public resourceUrlSearch = this.applicationConfigService.getEndpointForBackendGestudam('api/paquet-soins/search');
  public resourceUrlTypeStructureByStructure = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/structure-type-structures/structure'
  );

  public resourceUrlServices = this.applicationConfigService.getEndpointForBackendAdmin('api/unite-prestations');
  public resourceUrlServicesUniteCS = this.applicationConfigService.getEndpointForBackendAdmin('api/unite-prestations/cs');
  public resourceUrlServicesUnitePS = this.applicationConfigService.getEndpointForBackendAdmin('api/unite-prestations/ps');
  public resourceUrlServicesUniteEPS = this.applicationConfigService.getEndpointForBackendAdmin('api/unite-prestations/eps');
  // constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  public resourceUrlUnitePrestation = this.applicationConfigService.getEndpointForBackendAdmin('api/unite-presation/niveau');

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

  queryServices(req?: any): Observable<EntityArrayResponseTypeUnitePrestation> {
    const options = createRequestOption(req);
    return this.http.get<IInfosPaquetSoinUnitePrestation[]>(this.resourceUrlServices, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryServicesUniteCS(req?: any): Observable<EntityArrayResponseTypeUnitePrestation> {
    const options = createRequestOption(req);
    return this.http.get<IInfosPaquetSoinUnitePrestation[]>(this.resourceUrlServicesUniteCS, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryServicesUnitePS(req?: any): Observable<EntityArrayResponseTypeUnitePrestation> {
    const options = createRequestOption(req);
    return this.http.get<IInfosPaquetSoinUnitePrestation[]>(this.resourceUrlServicesUnitePS, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryServicesUniteEPS(req?: any): Observable<EntityArrayResponseTypeUnitePrestation> {
    const options = createRequestOption(req);
    return this.http.get<IInfosPaquetSoinUnitePrestation[]>(this.resourceUrlServicesUniteEPS, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  create(paquetSoin: IInfosPaquetSoin): Observable<EntityResponseType> {
    paquetSoin.infosPaquetSoinUnitePrestation = [];
    const copy = this.convertDateFromClient(paquetSoin);
    return this.http
      .post<IPaquetSoin>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(paquetSoin: IInfosPaquetSoin): Observable<EntityResponseType> {
    paquetSoin.infosPaquetSoinUnitePrestation = [];
    const copy = this.convertDateFromClient(paquetSoin);
    return this.http
      .put<IPaquetSoin>(`${this.resourceUrl}/${paquetSoin.id as number}`, copy, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(paquetSoin: IPaquetSoin): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(paquetSoin);
    return this.http
      .patch<IPaquetSoin>(`${this.resourceUrl}/${getPaquetSoinIdentifier(paquetSoin) as number}`, copy, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IPaquetSoin>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IPaquetSoin[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryUnitePrestationNiveau(req?: any): Observable<EntityArrayResponseTypeUnite> {
    const options = createRequestOption(req);
    return this.http.get<IUnitePrestation[]>(this.resourceUrlUnitePrestation, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  querySearch(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IPaquetSoin[]>(this.resourceUrlSearch, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }
  queryType(structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IPaquetSoin[]>(`${this.resourceUrl}/type-beneficiaire?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  /* queryTypeStructureByStructure(structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructureTypeStructure[]>(`${this.resourceUrlTypeStructureByStructure}?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }*/

  addPaquetSoinToCollectionIfMissing(
    paquetSoinCollection: IPaquetSoin[],
    ...paquetSoinsToCheck: (IPaquetSoin | null | undefined)[]
  ): IPaquetSoin[] {
    const paquetSoins: IPaquetSoin[] = paquetSoinsToCheck.filter(isPresent);
    if (paquetSoins.length > 0) {
      const paquetSoinCollectionIdentifiers = paquetSoinCollection.map(paquetSoinItem => getPaquetSoinIdentifier(paquetSoinItem)!);
      const paquetSoinsToAdd = paquetSoins.filter(paquetSoinItem => {
        const paquetSoinIdentifier = getPaquetSoinIdentifier(paquetSoinItem);
        if (paquetSoinIdentifier == null || paquetSoinCollectionIdentifiers.includes(paquetSoinIdentifier)) {
          return false;
        }
        paquetSoinCollectionIdentifiers.push(paquetSoinIdentifier);
        return true;
      });
      return [...paquetSoinsToAdd, ...paquetSoinCollection];
    }
    //console.log("paquetSoinSharedCollection",paquetSoinCollection)
    return paquetSoinCollection;
  }

  protected convertDateFromClient(paquetSoin: IPaquetSoin): IPaquetSoin {
    return Object.assign({}, paquetSoin, {
      // dateEnregistrement: paquetSoin.dateEnregistrement?.isValid() ? paquetSoin.dateEnregistrement.format(DATE_FORMAT) : undefined,
      dateInsert: paquetSoin.dateInsert?.isValid() ? paquetSoin.dateInsert.format(DATE_FORMAT) : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      // res.body.dateEnregistrement = res.body.dateEnregistrement ? dayjs(res.body.dateEnregistrement) : undefined;
      res.body.dateInsert = res.body.dateInsert ? dayjs(res.body.dateInsert) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((paquetSoin: IPaquetSoin) => {
        //    paquetSoin.dateEnregistrement = paquetSoin.dateEnregistrement ? dayjs(paquetSoin.dateEnregistrement) : undefined;
        paquetSoin.dateInsert = paquetSoin.dateInsert ? dayjs(paquetSoin.dateInsert) : undefined;
      });
    }
    return res;
  }
}

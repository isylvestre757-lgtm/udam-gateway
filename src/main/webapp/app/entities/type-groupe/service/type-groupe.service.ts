import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITypeGroupe, getTypeGroupeIdentifier } from '../type-groupe.model';
import { SERVER_API_GESTUDAM_URL } from 'app/app.constants';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IPaquetSoin } from 'app/entities/paquet-soin/paquet-soin.model';

export type EntityResponseType = HttpResponse<ITypeGroupe>;
export type EntityArrayResponseType = HttpResponse<ITypeGroupe[]>;

@Injectable({ providedIn: 'root' })
export class TypeGroupeService {
  public resourceUrl = SERVER_API_GESTUDAM_URL + 'api/type-groupes';
  public resourceUrlSearch = this.applicationConfigService.getEndpointForBackendGestudam('api/type-groupes/search');

  public resourceUrlTypeGroupe = SERVER_API_GESTUDAM_URL + 'api/type-groupes';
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

  create(typeGroupe: ITypeGroupe): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(typeGroupe);
    return this.http
      .post<ITypeGroupe>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(typeGroupe: ITypeGroupe): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(typeGroupe);
    return this.http
      .put<ITypeGroupe>(`${this.resourceUrl}/${getTypeGroupeIdentifier(typeGroupe) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(typeGroupe: ITypeGroupe): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(typeGroupe);
    return this.http
      .patch<ITypeGroupe>(`${this.resourceUrl}/${getTypeGroupeIdentifier(typeGroupe) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ITypeGroupe>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ITypeGroupe[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  querySearch(structureId: number, motCles: string, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IPaquetSoin[]>(`${this.resourceUrlSearch}?structureId=${structureId}&motCles=${motCles}`, {
        headers: this.header,
        params: options,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }
  queryTypeGroupe(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypeGroupe[]>(this.resourceUrlTypeGroupe, { params: options, headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTypeGroupeToCollectionIfMissing(
    typeGroupeCollection: ITypeGroupe[],
    ...typeGroupesToCheck: (ITypeGroupe | null | undefined)[]
  ): ITypeGroupe[] {
    const typeGroupes: ITypeGroupe[] = typeGroupesToCheck.filter(isPresent);
    if (typeGroupes.length > 0) {
      const typeGroupeCollectionIdentifiers = typeGroupeCollection.map(typeGroupeItem => getTypeGroupeIdentifier(typeGroupeItem)!);
      const typeGroupesToAdd = typeGroupes.filter(typeGroupeItem => {
        const typeGroupeIdentifier = getTypeGroupeIdentifier(typeGroupeItem);
        if (typeGroupeIdentifier == null || typeGroupeCollectionIdentifiers.includes(typeGroupeIdentifier)) {
          return false;
        }
        typeGroupeCollectionIdentifiers.push(typeGroupeIdentifier);
        return true;
      });
      return [...typeGroupesToAdd, ...typeGroupeCollection];
    }
    return typeGroupeCollection;
  }

  protected convertDateFromClient(typeGroupe: ITypeGroupe): ITypeGroupe {
    return Object.assign({}, typeGroupe, {
      dateInsert: typeGroupe.dateInsert?.isValid() ? typeGroupe.dateInsert.toJSON() : undefined,
      dateUpdate: typeGroupe.dateUpdate?.isValid() ? typeGroupe.dateUpdate.toJSON() : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateInsert = res.body.dateInsert ? dayjs(res.body.dateInsert) : undefined;
      res.body.dateUpdate = res.body.dateUpdate ? dayjs(res.body.dateUpdate) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((typeGroupe: ITypeGroupe) => {
        typeGroupe.dateInsert = typeGroupe.dateInsert ? dayjs(typeGroupe.dateInsert) : undefined;
        typeGroupe.dateUpdate = typeGroupe.dateUpdate ? dayjs(typeGroupe.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

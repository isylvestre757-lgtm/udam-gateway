import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_GESTAM_URL, SERVER_API_GESTUDAM_URL } from 'app/app.constants';
import { createRequestOption } from 'app/core/request/request-util';
import { IParrainage } from './parrainage.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IAdhesion } from 'app/shared/model/adhesion.model';

type EntityResponseAdhesion = HttpResponse<IAdhesion>;
type EntityResponseType = HttpResponse<IParrainage>;
type EntityArrayResponseType = HttpResponse<IParrainage[]>;

@Injectable({ providedIn: 'root' })
export class ParrainageService {
  public resourceUrl = SERVER_API_GESTUDAM_URL + 'api/parrainages';
  public resourceUrlSearch = SERVER_API_GESTUDAM_URL + 'api/parrainages/search';
  public resourceUrlSearchStructure = SERVER_API_GESTUDAM_URL + 'api/parrainages/search/structure';
  public resourceUrlValidation = SERVER_API_GESTUDAM_URL + 'api/parrainages/validation';
  public resourceUrlGetAdhesion = SERVER_API_GESTUDAM_URL + 'api/adhesions/code-assure';
  private header: HttpHeaders;
  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(parrainage: IParrainage): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(parrainage);
    return this.http
      .post<IParrainage>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(parrainage: IParrainage): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(parrainage);
    return this.http
      .put<IParrainage>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IParrainage>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IParrainage[]>(this.resourceUrl + '/etat', { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryStructure(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IParrainage[]>(this.resourceUrl + '/etat/structure', { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  querySearch(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IParrainage[]>(this.resourceUrlSearch, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  querySearchStruture(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IParrainage[]>(this.resourceUrlSearchStructure, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  validation(parrainage: IParrainage): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(parrainage);
    return this.http
      .post<IParrainage>(this.resourceUrlValidation, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  findAdhesionByStructureAndCodeAssure(structureId: number, codeAssure: string): Observable<HttpResponse<IAdhesion>> {
    return this.http.get<IAdhesion>(`${this.resourceUrlGetAdhesion}?structureId=${structureId}&codeAssure=${codeAssure}`, {
      headers: this.header,
      observe: 'response',
    });
    //.pipe(map((res: EntityResponseAdhesion) => this.convertDateFromServerAdh(res)));
  }

  protected convertDateFromClient(parrainage: IParrainage): IParrainage {
    const copy: IParrainage = Object.assign({}, parrainage, {
      //dateParrainage: parrainage.dateParrainage != null && parrainage.dateParrainage.isValid() ? parrainage.dateParrainage.toJSON() : null,
    });
    return copy;
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateParrainage = res.body.dateParrainage != null ? moment(res.body.dateParrainage) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((parrainage: IParrainage) => {
        parrainage.dateParrainage = parrainage.dateParrainage != null ? moment(parrainage.dateParrainage) : undefined;
      });
    }
    return res;
  }
}

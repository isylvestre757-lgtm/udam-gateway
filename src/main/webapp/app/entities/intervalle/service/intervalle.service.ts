import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IIntervalle, getIntervalleIdentifier } from '../intervalle.model';
import { SERVER_API_GESTUDAM_URL } from 'app/app.constants';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';

export type EntityResponseType = HttpResponse<IIntervalle>;
export type EntityArrayResponseType = HttpResponse<IIntervalle[]>;

@Injectable({ providedIn: 'root' })
export class IntervalleService {
  // public resourceUrl = this.applicationConfigService.getEndpointFor('api/intervalles');

  public resourceUrl = SERVER_API_GESTUDAM_URL + 'api/intervalles';
  public resourceUrltc = SERVER_API_GESTUDAM_URL + 'api/intervallesbytc';
  public resourceUrlListtc = SERVER_API_GESTUDAM_URL + 'api/intervallesListByTc';
  public resourceUrlIntervalle = SERVER_API_GESTUDAM_URL + 'api/intervalle-cotisation';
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
  create(intervalle: IIntervalle): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(intervalle);
    return this.http
      .post<IIntervalle>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(intervalle: IIntervalle): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(intervalle);
    return this.http
      .put<IIntervalle>(`${this.resourceUrl}/${getIntervalleIdentifier(intervalle) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(intervalle: IIntervalle): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(intervalle);
    return this.http
      .patch<IIntervalle>(`${this.resourceUrl}/${getIntervalleIdentifier(intervalle) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IIntervalle>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IIntervalle[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  // ajout de ndickou///////////////////////////////

  queryListTC(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IIntervalle[]>(this.resourceUrlListtc, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  querytc(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IIntervalle[]>(this.resourceUrltc, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  ////////////////////fin ndickou//////////////////////////////////////////////////////

  queryIntervalle(structureId: number, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IIntervalle[]>(`${this.resourceUrlIntervalle}?structureId=${structureId}`, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }
  getIntervalleByTypeCotisation(structureId: number, typeCotisationId: number): Observable<EntityArrayResponseType> {
    return this.http
      .get<IIntervalle[]>(`${this.resourceUrl}/cotisation?structureId=${structureId}&typeCotisationId=${typeCotisationId}`, {
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addIntervalleToCollectionIfMissing(
    intervalleCollection: IIntervalle[],
    ...intervallesToCheck: (IIntervalle | null | undefined)[]
  ): IIntervalle[] {
    const intervalles: IIntervalle[] = intervallesToCheck.filter(isPresent);
    if (intervalles.length > 0) {
      const intervalleCollectionIdentifiers = intervalleCollection.map(intervalleItem => getIntervalleIdentifier(intervalleItem)!);
      const intervallesToAdd = intervalles.filter(intervalleItem => {
        const intervalleIdentifier = getIntervalleIdentifier(intervalleItem);
        if (intervalleIdentifier == null || intervalleCollectionIdentifiers.includes(intervalleIdentifier)) {
          return false;
        }
        intervalleCollectionIdentifiers.push(intervalleIdentifier);
        return true;
      });
      return [...intervallesToAdd, ...intervalleCollection];
    }
    return intervalleCollection;
  }

  protected convertDateFromClient(intervalle: IIntervalle): IIntervalle {
    return Object.assign({}, intervalle, {
      dateInsert: intervalle.dateInsert?.isValid() ? intervalle.dateInsert.toJSON() : undefined,
      dateUpdate: intervalle.dateUpdate?.isValid() ? intervalle.dateUpdate.toJSON() : undefined,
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
      res.body.forEach((intervalle: IIntervalle) => {
        intervalle.dateInsert = intervalle.dateInsert ? dayjs(intervalle.dateInsert) : undefined;
        intervalle.dateUpdate = intervalle.dateUpdate ? dayjs(intervalle.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

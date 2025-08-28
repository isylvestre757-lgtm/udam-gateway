import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { IOperation } from './model/operation.model';
import { IMotifAnnulationOperation } from 'app/shared/model/motif-annulation-operation.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

import * as dayjs from 'dayjs';

type EntityResponseType = HttpResponse<IOperation>;
type EntityArrayResponseType = HttpResponse<IOperation[]>;
type EntityArrayResponseTypeMotifAnnulationOperation = HttpResponse<IMotifAnnulationOperation[]>;

@Injectable({ providedIn: 'root' })
export class OperationService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/operations';
  public resourceUrlSearch = SERVER_API_FINANCE_URL + 'api/operations/search';
  public resourceUrlMotifAnnulationOperation = SERVER_API_FINANCE_URL + 'api/motif-annulation-operations';
  public resourceUrlLastOperation = SERVER_API_FINANCE_URL + 'api/lastoperations';
  public resourceUrlByStructure = SERVER_API_FINANCE_URL + 'api/operations/structure';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(operation: IOperation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(operation);
    return this.http
      .post<IOperation>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(operation: IOperation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(operation);
    return this.http
      .put<IOperation>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IOperation>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IOperation[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  querySearch(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IOperation[]>(this.resourceUrlSearch, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  queryMotifAnnulationOperation(req?: any): Observable<EntityArrayResponseTypeMotifAnnulationOperation> {
    const options = createRequestOption(req);
    return this.http.get<IMotifAnnulationOperation[]>(this.resourceUrlMotifAnnulationOperation, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }
  queryLastOperation(structureId: string): Observable<EntityArrayResponseType> {
    const p = new HttpParams().set('structureId', '' + structureId);
    return this.http.get<IOperation[]>(this.resourceUrlLastOperation, { headers: this.header, params: p, observe: 'response' });
  }

  queryByStructure(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IOperation[]>(this.resourceUrlByStructure, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  annulation(operation: IOperation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(operation);
    return this.http
      .put<IOperation>(`${this.resourceUrl}/annulation`, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  protected convertDateFromClient(operation: IOperation): IOperation {
    return Object.assign({}, operation, {
      dateHeureInsert: operation.dateHeureInsert?.isValid() ? operation.dateHeureInsert.toJSON() : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateHeureInsert = res.body.dateHeureInsert != null ? dayjs(res.body.dateHeureInsert) : null;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((operation: IOperation) => {
        operation.dateHeureInsert = operation.dateHeureInsert != null ? dayjs(operation.dateHeureInsert) : null;
      });
    }
    return res;
  }
}

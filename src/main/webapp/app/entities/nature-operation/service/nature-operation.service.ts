import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_FINANCE_URL } from 'app/app.constants';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import { INatureOperation } from 'app/entities/nature-operation/model/nature-operation.model';

type EntityResponseType = HttpResponse<INatureOperation>;
type EntityArrayResponseType = HttpResponse<INatureOperation[]>;

@Injectable({ providedIn: 'root' })
export class NatureOperationService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/nature-operations';
  public resourceUrlTPCRegime = SERVER_API_FINANCE_URL + 'api/nature-operations/tpcregime';
  public resourceUrlNatureOpeByTypeStructConnect = SERVER_API_FINANCE_URL + 'api/nature-operations/natureOpeByTypeStructConnect';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(natureOperation: INatureOperation): Observable<EntityResponseType> {
    return this.http.post<INatureOperation>(this.resourceUrl, natureOperation, { headers: this.header, observe: 'response' });
  }

  update(natureOperation: INatureOperation): Observable<EntityResponseType> {
    return this.http.put<INatureOperation>(this.resourceUrl, natureOperation, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<INatureOperation>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<INatureOperation[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
  }

  querynatureoperationsTPCRegime(TPCId: number, typeStructureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<INatureOperation[]>(`${this.resourceUrlTPCRegime}?TPCId=${TPCId}&typeStructureId=${typeStructureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  findByCode(code: string, id: number, req?: any): Observable<EntityResponseType> {
    const options = createRequestOption(req);

    return this.http.get<INatureOperation>(`${this.resourceUrl}/codeNature/${code}/typeStructure/${id}`, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  queryNatureOpeByTypeStructConnect(idTypeStructureConnect: number): Observable<HttpResponse<any>> {
    return this.http.get<INatureOperation[]>(`${this.resourceUrlNatureOpeByTypeStructConnect}/${idTypeStructureConnect}`, {
      headers: this.header,
      observe: 'response',
    });
  }
}

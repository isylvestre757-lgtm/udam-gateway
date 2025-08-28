import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_FINANCE_URL } from 'app/app.constants';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ICaisse } from 'app/shared/model/caisse.model';

type EntityResponseType = HttpResponse<ICaisse>;
type EntityArrayResponseType = HttpResponse<ICaisse[]>;

@Injectable({ providedIn: 'root' })
export class CaisseService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/caisses';
  public resourceUrlCaisseStructure = SERVER_API_FINANCE_URL + 'api/caisses/structure';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(caisse: ICaisse): Observable<EntityResponseType> {
    return this.http.post<ICaisse>(this.resourceUrl, caisse, { headers: this.header, observe: 'response' });
  }

  update(caisse: ICaisse): Observable<EntityResponseType> {
    return this.http.put<ICaisse>(this.resourceUrl, caisse, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ICaisse>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ICaisse[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
  }

  querySoldeCaisse(caisseId: number): Observable<HttpResponse<any>> {
    return this.http.get<ICaisse[]>(this.resourceUrl, { headers: this.header, observe: 'response' });
  }

  queryCaisseStructConnect(structConnectId: number, req?: any): Observable<HttpResponse<any>> {
    const options = createRequestOption(req);
    return this.http.get<ICaisse[]>(`${this.resourceUrlCaisseStructure}/${structConnectId}`, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }
}

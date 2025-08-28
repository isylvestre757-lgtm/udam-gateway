import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { ITypeCaisse } from './model/type-caisse.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<ITypeCaisse>;
type EntityArrayResponseType = HttpResponse<ITypeCaisse[]>;

@Injectable({ providedIn: 'root' })
export class TypeCaisseService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/type-caisses';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(typeCaisse: ITypeCaisse): Observable<EntityResponseType> {
    return this.http.post<ITypeCaisse>(this.resourceUrl, typeCaisse, { headers: this.header, observe: 'response' });
  }

  update(typeCaisse: ITypeCaisse): Observable<EntityResponseType> {
    return this.http.put<ITypeCaisse>(this.resourceUrl, typeCaisse, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ITypeCaisse>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypeCaisse[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }
}

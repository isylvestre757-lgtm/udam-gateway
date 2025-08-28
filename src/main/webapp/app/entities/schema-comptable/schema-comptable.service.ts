import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { ISchemaComptable } from './model/schema-comptable.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<ISchemaComptable>;
type EntityArrayResponseType = HttpResponse<ISchemaComptable[]>;

@Injectable({ providedIn: 'root' })
export class SchemaComptableService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/schema-comptables';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(schemaComptable: ISchemaComptable): Observable<EntityResponseType> {
    return this.http.post<ISchemaComptable>(this.resourceUrl, schemaComptable, { headers: this.header, observe: 'response' });
  }

  update(schemaComptable: ISchemaComptable): Observable<EntityResponseType> {
    return this.http.put<ISchemaComptable>(this.resourceUrl, schemaComptable, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ISchemaComptable>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ISchemaComptable[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }
}

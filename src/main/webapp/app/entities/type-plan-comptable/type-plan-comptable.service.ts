import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { createRequestOption } from 'app/core/request/request-util';
import { ITypePlanComptable } from './model/type-plan-comptable.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';

type EntityResponseType = HttpResponse<ITypePlanComptable>;
type EntityArrayResponseType = HttpResponse<ITypePlanComptable[]>;

@Injectable({ providedIn: 'root' })
export class TypePlanComptableService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/type-plan-comptables';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(typePlanComptable: ITypePlanComptable): Observable<EntityResponseType> {
    return this.http.post<ITypePlanComptable>(this.resourceUrl, typePlanComptable, { headers: this.header, observe: 'response' });
  }

  update(typePlanComptable: ITypePlanComptable): Observable<EntityResponseType> {
    return this.http.put<ITypePlanComptable>(this.resourceUrl, typePlanComptable, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ITypePlanComptable>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypePlanComptable[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }
}

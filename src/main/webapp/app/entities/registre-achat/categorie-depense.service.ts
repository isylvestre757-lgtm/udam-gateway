import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { ICategorieDepense } from 'app/shared/model/categorie-depense.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<ICategorieDepense>;
type EntityArrayResponseType = HttpResponse<ICategorieDepense[]>;

@Injectable({ providedIn: 'root' })
export class CategorieDepenseService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/categorie-depenses';
  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(categorieDepense: ICategorieDepense): Observable<EntityResponseType> {
    return this.http.post<ICategorieDepense>(this.resourceUrl, categorieDepense, { headers: this.header, observe: 'response' });
  }

  update(categorieDepense: ICategorieDepense): Observable<EntityResponseType> {
    return this.http.put<ICategorieDepense>(this.resourceUrl, categorieDepense, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ICategorieDepense>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ICategorieDepense[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }
}

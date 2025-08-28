import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { ITypeJournal } from './model/type-journal.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<ITypeJournal>;
type EntityArrayResponseType = HttpResponse<ITypeJournal[]>;

@Injectable({ providedIn: 'root' })
export class TypeJournalService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/type-journals';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }
  create(typeJournal: ITypeJournal): Observable<EntityResponseType> {
    return this.http.post<ITypeJournal>(this.resourceUrl, typeJournal, { headers: this.header, observe: 'response' });
  }

  update(typeJournal: ITypeJournal): Observable<EntityResponseType> {
    return this.http.put<ITypeJournal>(this.resourceUrl, typeJournal, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ITypeJournal>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypeJournal[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }
}

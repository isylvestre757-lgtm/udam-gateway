import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_FINANCE_URL } from 'app/app.constants';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IJournal } from 'app/entities/journal/model/journal.model';

type EntityResponseType = HttpResponse<IJournal>;
type EntityArrayResponseType = HttpResponse<IJournal[]>;

@Injectable({ providedIn: 'root' })
export class JournalService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/journals';
  public resourceUrlAllByStructure = SERVER_API_FINANCE_URL + 'api/journals/all/structure';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(journal: IJournal): Observable<EntityResponseType> {
    return this.http.post<IJournal>(this.resourceUrl, journal, { headers: this.header, observe: 'response' });
  }

  update(journal: IJournal): Observable<EntityResponseType> {
    return this.http.put<IJournal>(this.resourceUrl, journal, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IJournal>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  findAllByStructure(structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IJournal[]>(`${this.resourceUrlAllByStructure}/${structureId}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IJournal[]>(`${this.resourceUrl}/structure`, { headers: this.header, params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  findByTypeMoyenPaiement(typeMoyenPaiementId: number): Observable<EntityResponseType> {
    return this.http.get<IJournal>(`${this.resourceUrl}/type-moyen-paiement/${typeMoyenPaiementId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findByCompte(compteId: number, structureId: number): Observable<EntityResponseType> {
    return this.http.get<IJournal>(`${this.resourceUrl}/compte/structure/${compteId}/${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }
}

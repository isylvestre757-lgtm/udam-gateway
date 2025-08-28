import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_FINANCE_URL } from 'app/app.constants';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ICompteBancaire } from 'app/entities/compte-bancaire/model/compte-bancaire.model';

type EntityResponseType = HttpResponse<ICompteBancaire>;
type EntityArrayResponseType = HttpResponse<ICompteBancaire[]>;

@Injectable({ providedIn: 'root' })
export class CompteBancaireService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/compte-bancaires';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', `Bearer ${this.authServerProvider.getToken()}`)
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(compteBancaire: ICompteBancaire): Observable<EntityResponseType> {
    return this.http.post<ICompteBancaire>(this.resourceUrl, compteBancaire, { headers: this.header, observe: 'response' });
  }

  update(compteBancaire: ICompteBancaire): Observable<EntityResponseType> {
    return this.http.put<ICompteBancaire>(this.resourceUrl, compteBancaire, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ICompteBancaire>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ICompteBancaire[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  getCompteBancaireByStructure(structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompteBancaire[]>(`${this.resourceUrl}/structure/${structureId}`, { headers: this.header, observe: 'response' });
  }
}

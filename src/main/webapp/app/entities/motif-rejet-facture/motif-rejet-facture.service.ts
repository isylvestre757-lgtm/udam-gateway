import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_SITFAC_URL } from 'app/app.constants';
import { IMotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from '../../core/request/request-util';

type EntityResponseType = HttpResponse<IMotifRejetFacture>;
type EntityArrayResponseType = HttpResponse<IMotifRejetFacture[]>;

@Injectable({ providedIn: 'root' })
export class MotifRejetFactureService {
  public resourceUrl = SERVER_API_SITFAC_URL + 'api/motif-rejet-factures';
  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(motifRejetFacture: IMotifRejetFacture): Observable<EntityResponseType> {
    return this.http.post<IMotifRejetFacture>(this.resourceUrl, motifRejetFacture, { headers: this.header, observe: 'response' });
  }

  update(motifRejetFacture: IMotifRejetFacture): Observable<EntityResponseType> {
    return this.http.put<IMotifRejetFacture>(this.resourceUrl, motifRejetFacture, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IMotifRejetFacture>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IMotifRejetFacture[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }
}

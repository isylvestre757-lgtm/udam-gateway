import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_SITFAC_URL, SERVER_API_URL } from 'app/app.constants';
import { IDetailFactureGlobal } from 'app/shared/model/detail-facture-global.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<IDetailFactureGlobal>;
type EntityArrayResponseType = HttpResponse<IDetailFactureGlobal[]>;

type EntityResponseTypeNumber = HttpResponse<number>;

@Injectable({ providedIn: 'root' })
export class DetailFactureGlobalService {
  public resourceUrl = SERVER_API_URL + 'api/detail-facture-globals';
  public resourceUrlNbreFactureIndivRejetee = SERVER_API_SITFAC_URL + 'api/detail-facture-globals/total-facture-indiv-rejetee';

  //constructor(protected http: HttpClient) {}

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  queryNbreFactureRejete(factureGlobaleId: number): Observable<EntityResponseTypeNumber> {
    return this.http.get<number>(`${this.resourceUrlNbreFactureIndivRejetee}?factureGlobaleId=${factureGlobaleId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  create(detailFactureGlobal: IDetailFactureGlobal): Observable<EntityResponseType> {
    return this.http.post<IDetailFactureGlobal>(this.resourceUrl, detailFactureGlobal, { observe: 'response' });
  }

  update(detailFactureGlobal: IDetailFactureGlobal): Observable<EntityResponseType> {
    return this.http.put<IDetailFactureGlobal>(this.resourceUrl, detailFactureGlobal, { observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IDetailFactureGlobal>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IDetailFactureGlobal[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { IPaiementAchat } from './model/paiement-achat.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<IPaiementAchat>;
type EntityArrayResponseType = HttpResponse<IPaiementAchat[]>;

@Injectable({ providedIn: 'root' })
export class PaiementAchatService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/paiement-achats';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(paiementAchat: IPaiementAchat): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(paiementAchat);
    return this.http
      .post<IPaiementAchat>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(paiementAchat: IPaiementAchat): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(paiementAchat);
    return this.http
      .put<IPaiementAchat>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IPaiementAchat>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IPaiementAchat[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  findPaieAchByRegAch(registreAchatId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IPaiementAchat[]>(`${this.resourceUrl + '/registre-achat'}/${registreAchatId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  protected convertDateFromClient(paiementAchat: IPaiementAchat): IPaiementAchat {
    const copy: IPaiementAchat = Object.assign({}, paiementAchat, {
      datePaiement: paiementAchat.datePaiement != null ? paiementAchat.datePaiement : null,
    });
    return copy;
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.datePaiement = res.body.datePaiement != null ? res.body.datePaiement : null;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((paiementAchat: IPaiementAchat) => {
        paiementAchat.datePaiement = paiementAchat.datePaiement != null ? paiementAchat.datePaiement : null;
      });
    }
    return res;
  }
}

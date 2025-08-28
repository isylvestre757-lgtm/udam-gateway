import { Injectable, TemplateRef } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { IRegistreAchat } from './model/registre-achat.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<IRegistreAchat>;
type EntityArrayResponseType = HttpResponse<IRegistreAchat[]>;

@Injectable({ providedIn: 'root' })
export class RegistreAchatService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/registre-achats';
  public resourceUrGetRegistreAchatByRef = SERVER_API_FINANCE_URL + 'api/registre-achats/reference';

  toasts: any[] = [];

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(registreAchat: IRegistreAchat): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(registreAchat);
    return this.http
      .post<IRegistreAchat>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(registreAchat: IRegistreAchat): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(registreAchat);
    return this.http
      .put<IRegistreAchat>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  paiement(registreAchat: IRegistreAchat): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(registreAchat);
    return this.http
      .put<IRegistreAchat>(this.resourceUrl + '/paiement-facture', copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }
  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IRegistreAchat>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IRegistreAchat[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  queryByStructure(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IRegistreAchat[]>(this.resourceUrl + '/structure', { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  findFactureByReference(structureId: number, reference: string): Observable<EntityResponseType> {
    return this.http
      .get<IRegistreAchat>(`${this.resourceUrGetRegistreAchatByRef}?structureId=${structureId}&reference=${reference}`, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  show(textOrTpl: string | TemplateRef<any>, options: any = {}): void {
    this.toasts.push({ textOrTpl, ...options });
  }

  remove(toast: any): void {
    this.toasts = this.toasts.filter(t => t !== toast);
  }

  clear(): void {
    this.toasts.splice(0, this.toasts.length);
  }

  protected convertDateFromClient(registreAchat: IRegistreAchat): IRegistreAchat {
    const copy: IRegistreAchat = Object.assign({}, registreAchat, {
      dateEnregistrement: registreAchat.dateEnregistrement != null ? registreAchat.dateEnregistrement : null,
    });
    return copy;
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateEnregistrement = res.body.dateEnregistrement != null ? res.body.dateEnregistrement : null;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((registreAchat: IRegistreAchat) => {
        registreAchat.dateEnregistrement = registreAchat.dateEnregistrement != null ? registreAchat.dateEnregistrement : null;
      });
    }
    return res;
  }
}

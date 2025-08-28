import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { IBilanOuverture } from './model/bilan-ouverture.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<IBilanOuverture>;
type EntityArrayResponseType = HttpResponse<IBilanOuverture[]>;

@Injectable({ providedIn: 'root' })
export class BilanOuvertureService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/bilan-ouvertures';
  public resourceStructureUrl = SERVER_API_FINANCE_URL + 'api/bilan-ouvertures/structures';

  private header: HttpHeaders;
  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(bilanOuverture: IBilanOuverture): Observable<EntityResponseType> {
    return this.http.post<IBilanOuverture>(this.resourceUrl, bilanOuverture, { headers: this.header, observe: 'response' });
  }

  update(bilanOuverture: IBilanOuverture): Observable<EntityResponseType> {
    return this.http.put<IBilanOuverture>(this.resourceUrl, bilanOuverture, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IBilanOuverture>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IBilanOuverture[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  queryStructure(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IBilanOuverture[]>(this.resourceStructureUrl, { params: options, headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  protected convertDateFromClient(bilanOuverture: IBilanOuverture): IBilanOuverture {
    const copy: IBilanOuverture = Object.assign({}, bilanOuverture, {
      dateOuverture: bilanOuverture.dateOuverture != null ? bilanOuverture.dateOuverture : null,
    });
    return copy;
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateOuverture = res.body.dateOuverture != null ? res.body.dateOuverture : null;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((bilanOuverture: IBilanOuverture) => {
        bilanOuverture.dateOuverture = bilanOuverture.dateOuverture != null ? bilanOuverture.dateOuverture : null;
      });
    }
    return res;
  }
}

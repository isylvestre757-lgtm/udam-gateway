import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_GESTAM_URL, SERVER_API_GESTUDAM_URL } from 'app/app.constants';
import { IBeneficiaireSunu } from 'app/shared/model/beneficiaire-sunu.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<IBeneficiaireSunu>;
type EntityArrayResponseType = HttpResponse<IBeneficiaireSunu[]>;

@Injectable({ providedIn: 'root' })
export class BeneficiaireSunuService {
  public resourceUrl = SERVER_API_GESTUDAM_URL + 'api/beneficiaire-sunus';
  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(beneficiaireSunu: IBeneficiaireSunu): Observable<EntityResponseType> {
    return this.http.post<IBeneficiaireSunu>(this.resourceUrl, beneficiaireSunu, { headers: this.header, observe: 'response' });
  }

  update(beneficiaireSunu: IBeneficiaireSunu): Observable<EntityResponseType> {
    return this.http.put<IBeneficiaireSunu>(this.resourceUrl, beneficiaireSunu, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IBeneficiaireSunu>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IBeneficiaireSunu[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  findBeneficiairesByParainage(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IBeneficiaireSunu[]>(`${this.resourceUrl}/parrainage`, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }
}

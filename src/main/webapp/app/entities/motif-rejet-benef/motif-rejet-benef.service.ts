import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_GESTUDAM_URL, SERVER_API_SITFAC_URL } from 'app/app.constants';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from '../../core/request/request-util';
import { IMotifRejetBenef } from 'app/shared/model/motif-rejet-benef.model';

type EntityResponseType = HttpResponse<IMotifRejetBenef>;
type EntityArrayResponseType = HttpResponse<IMotifRejetBenef[]>;

@Injectable({ providedIn: 'root' })
export class MotifRejetBenefService {
  public resourceUrl = SERVER_API_GESTUDAM_URL + 'api/motif-rejet-benefs';
  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(motifRejetBenef: IMotifRejetBenef): Observable<EntityResponseType> {
    return this.http.post<IMotifRejetBenef>(this.resourceUrl, motifRejetBenef, { headers: this.header, observe: 'response' });
  }

  update(motifRejetBenef: IMotifRejetBenef): Observable<EntityResponseType> {
    return this.http.put<IMotifRejetBenef>(this.resourceUrl, motifRejetBenef, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IMotifRejetBenef>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IMotifRejetBenef[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }
}

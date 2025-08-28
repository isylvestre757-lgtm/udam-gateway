import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_GESTAM_URL, SERVER_API_GESTUDAM_URL } from 'app/app.constants';
import { createRequestOption } from 'app/core/request/request-util';
import { IParrain } from './parrain.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { ApplicationConfigService } from 'app/core/config/application-config.service';

type EntityResponseType = HttpResponse<IParrain>;
type EntityArrayResponseType = HttpResponse<IParrain[]>;

@Injectable({ providedIn: 'root' })
export class ParrainService {
  public resourceUrl = SERVER_API_GESTUDAM_URL + 'api/parrains';

  private header?: HttpHeaders;

  constructor(
    protected http: HttpClient,
    private authServerProvider: AuthServerProvider,
    private applicationConfigService: ApplicationConfigService
  ) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(parrain: IParrain): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(parrain);
    return this.http
      .post<IParrain>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(parrain: IParrain): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(parrain);
    return this.http
      .put<IParrain>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IParrain>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }
  /* 
  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IParrain[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  } */
  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IParrain[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  protected convertDateFromClient(parrain: IParrain): IParrain {
    const copy: IParrain = Object.assign({}, parrain, {
      dateInscription: null,
    });
    return copy;
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateInscription = res.body.dateInscription != null ? moment(res.body.dateInscription) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((parrain: IParrain) => {
        parrain.dateInscription = parrain.dateInscription != null ? moment(parrain.dateInscription) : undefined;
      });
    }
    return res;
  }
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import { DATE_FORMAT } from 'app/config/input.constants';
import * as dayjs from 'dayjs';
import { ILocalite } from 'app/shared/model/localite.model';
import { IDistrict } from 'app/shared/model/district.model';

type EntityResponseType = HttpResponse<ILocalite>;
type EntityArrayResponseType = HttpResponse<ILocalite[]>;
type EntityArrayResponseTypeDistrict = HttpResponse<IDistrict[]>;

@Injectable({ providedIn: 'root' })
export class LocaliteService {
  public resourceUrl = SERVER_API_ADMIN_URL + 'api/localites';
  public resourceUrlDistrict = SERVER_API_ADMIN_URL + 'api/districts';
  public resourceUrlByTypeAndLibelle = SERVER_API_ADMIN_URL + 'api/localites/typeAndLibelle';
  private header: HttpHeaders;
  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(localite: ILocalite): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(localite);
    return this.http
      .post<ILocalite>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(localite: ILocalite): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(localite);
    return this.http
      .put<ILocalite>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ILocalite>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ILocalite[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  findLocalitesByType(code: string): Observable<EntityArrayResponseType> {
    return this.http.get<ILocalite[]>(`${this.resourceUrl + '/type'}?codeTypeLocalite=${code}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findLocalitesByTypeAndLibelle(code: string, libelle: string): Observable<EntityArrayResponseType> {
    return this.http.get<ILocalite[]>(`${this.resourceUrlByTypeAndLibelle}?codeTypeLocalite=${code}&libelle=${libelle}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findLocalitesByRattachement(localiteRattachementId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ILocalite[]>(`${this.resourceUrl + '/rattachement'}/${localiteRattachementId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findDistrictByRegion(localiteRattachementId: number): Observable<EntityArrayResponseTypeDistrict> {
    return this.http.get<IDistrict[]>(`${this.resourceUrlDistrict + '/region'}?regionId=${localiteRattachementId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  protected convertDateFromClient(localite: ILocalite): ILocalite {
    const copy: ILocalite = Object.assign({}, localite, {
      insertDate: localite.insertDate?.isValid() ? localite.insertDate.format(DATE_FORMAT) : undefined,
      updateDate: localite.updateDate?.isValid() ? localite.updateDate.format(DATE_FORMAT) : undefined,
    });
    return copy;
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.insertDate = res.body.insertDate != null ? dayjs(res.body.insertDate) : null;
      res.body.updateDate = res.body.updateDate != null ? dayjs(res.body.updateDate) : null;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((localite: ILocalite) => {
        localite.insertDate = localite.insertDate != null ? dayjs(localite.insertDate) : null;
        localite.updateDate = localite.updateDate != null ? dayjs(localite.updateDate) : null;
      });
    }
    return res;
  }
}

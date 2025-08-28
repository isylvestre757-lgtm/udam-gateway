import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { ITypeLocalite } from './model/type-localite.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import { DATE_FORMAT } from 'app/config/input.constants';

type EntityResponseType = HttpResponse<ITypeLocalite>;
type EntityArrayResponseType = HttpResponse<ITypeLocalite[]>;

@Injectable({ providedIn: 'root' })
export class TypeLocaliteService {
  public resourceUrl = SERVER_API_ADMIN_URL + 'api/type-localites';
  public resourceUrl2 = SERVER_API_ADMIN_URL + 'api/types-localites';
  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(typeLocalite: ITypeLocalite): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(typeLocalite);
    return this.http
      .post<ITypeLocalite>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(typeLocalite: ITypeLocalite): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(typeLocalite);
    return this.http
      .put<ITypeLocalite>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ITypeLocalite>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ITypeLocalite[]>(this.resourceUrl2, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  protected convertDateFromClient(typeLocalite: ITypeLocalite): ITypeLocalite {
    const copy: ITypeLocalite = Object.assign({}, typeLocalite, {
      insertDate: typeLocalite.insertDate?.isValid() ? typeLocalite.insertDate.format(DATE_FORMAT) : undefined,
      updateDate: typeLocalite.updateDate?.isValid() ? typeLocalite.updateDate.format(DATE_FORMAT) : undefined,
    });
    return copy;
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.insertDate = res.body.insertDate ? dayjs(res.body.insertDate) : undefined;
      res.body.updateDate = res.body.updateDate ? dayjs(res.body.updateDate) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((typeLocalite: ITypeLocalite) => {
        typeLocalite.insertDate = typeLocalite.insertDate != null ? dayjs(typeLocalite.insertDate) : null;
        typeLocalite.updateDate = typeLocalite.updateDate != null ? dayjs(typeLocalite.updateDate) : null;
      });
    }
    return res;
  }
}

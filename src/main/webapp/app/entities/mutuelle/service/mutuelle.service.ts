import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_ADMIN_URL, SERVER_API_GESTAM_URL } from 'app/app.constants';
import { IMutuelle } from 'app/shared/model/mutuelle.model';
import { IStructure } from 'app/shared/model/structure.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<IMutuelle>;
type EntityArrayResponseType = HttpResponse<IMutuelle[]>;

@Injectable({ providedIn: 'root' })
export class MutuelleService {
  public resourceUrl = SERVER_API_ADMIN_URL + 'api/mutuelles';
  public resourceUrlStructure = SERVER_API_ADMIN_URL + 'api/structures';
  public resourceUrlStructureList = SERVER_API_ADMIN_URL + 'api/structures/list';
  public resourceMutuelleByMotcles = SERVER_API_ADMIN_URL + 'api/mutuelles/mot-cles';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(mutuelle: IMutuelle): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(mutuelle);
    return this.http
      .post<IMutuelle>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(mutuelle: IMutuelle): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(mutuelle);
    return this.http
      .put<IMutuelle>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IMutuelle>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IMutuelle[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  findByStructure(idStructure: number): Observable<EntityResponseType> {
    return this.http
      .get<IMutuelle>(`${this.resourceUrl}/structure/${idStructure}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  findStructureFaitieres(): Observable<EntityArrayResponseType> {
    return this.http.get<IStructure[]>(`${this.resourceUrl}/structure-faitiere`, { headers: this.header, observe: 'response' });
  }

  queryMutuelleByMotcles(motCles: string, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    const p = new HttpParams().set('motCles', motCles).set('page', options.toString());

    return this.http.get<IMutuelle[]>(this.resourceMutuelleByMotcles, { headers: this.header, params: p, observe: 'response' });
  }

  findByCodeStructure(code: string): Observable<EntityResponseType> {
    return this.http
      .get<IMutuelle>(`${this.resourceUrl}/code-structure/${code}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  protected convertDateFromClient(mutuelle: IMutuelle): IMutuelle {
    const copy: IMutuelle = Object.assign({}, mutuelle, {
      dateAgrement: mutuelle.dateAgrement,
    });
    return copy;
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateAgrement;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((mutuelle: IMutuelle) => {
        mutuelle.dateAgrement;
      });
    }
    return res;
  }
}

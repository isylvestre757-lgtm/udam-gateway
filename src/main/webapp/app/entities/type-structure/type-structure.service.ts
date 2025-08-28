import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITypeLocalite } from '../type-localite/model/type-localite.model';

type EntityResponseType = HttpResponse<ITypeStructure>;
type EntityResponseTypeLocalite = HttpResponse<ITypeLocalite>;
type EntityArrayResponseType = HttpResponse<ITypeStructure[]>;

@Injectable({ providedIn: 'root' })
export class TypeStructureService {
  public resourceUrl = SERVER_API_ADMIN_URL + 'api/type-structures';
  public resourceUrlTypeStructureRole = SERVER_API_ADMIN_URL + 'api/type-structures/role';
  public resourceUrlTypeStructure = SERVER_API_ADMIN_URL + 'api/type-structures/list';
  public resource1UrlTypeStructure = SERVER_API_ADMIN_URL + 'api/type-structure-assur';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(typeStructure: ITypeStructure): Observable<EntityResponseType> {
    return this.http.post<ITypeStructure>(this.resourceUrl, typeStructure, { headers: this.header, observe: 'response' });
  }

  update(typeStructure: ITypeStructure): Observable<EntityResponseType> {
    return this.http.put<ITypeStructure>(this.resourceUrl, typeStructure, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ITypeStructure>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypeStructure[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  // type-structure.service.ts
  getTypeStructures(): Observable<ITypeStructure[]> {
    return this.http.get<ITypeStructure[]>(`${this.resourceUrl}/sencsu-msd`, {
      headers: this.header
    });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  queryTypeStructureRole(req?: any): Observable<EntityResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypeStructure>(this.resourceUrlTypeStructureRole, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  queryTypeStructuresAGerer(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypeStructure[]>(this.resourceUrlTypeStructure, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  findByCategorie(id: number): Observable<EntityArrayResponseType> {
    return this.http.get<ITypeStructure[]>(`${this.resourceUrl}/catego?categorieId=${id}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findByCodeCategorie(code: string): Observable<EntityArrayResponseType> {
    return this.http.get<ITypeStructure[]>(`${this.resourceUrl}/categorie-code?codeCategorie=${code}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  getTypeLocalideByLibelle(libelle: string): Observable<EntityResponseTypeLocalite> {
    return this.http.get<ITypeLocalite>(SERVER_API_ADMIN_URL + `api/types-localites/${libelle}`, {
      headers: this.header,
      observe: 'response',
    });
  }
}

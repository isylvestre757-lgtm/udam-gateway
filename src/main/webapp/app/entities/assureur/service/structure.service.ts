import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IStructure } from 'app/shared/model/structure.model';

type EntityResponseType = HttpResponse<IStructure>;
type EntityArrayResponseType = HttpResponse<IStructure[]>;

@Injectable({ providedIn: 'root' })
export class StructureService {
  public resourceUrl = SERVER_API_ADMIN_URL + 'api/structures';
  public resourceUrlAll = SERVER_API_ADMIN_URL + 'api/structures/all';
  public resourceStructureUrl = SERVER_API_ADMIN_URL + 'api/structures/select';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }
  create(structure: IStructure): Observable<EntityResponseType> {
    return this.http.post<IStructure>(this.resourceUrl, structure, { headers: this.header, observe: 'response' });
  }

  update(structure: IStructure): Observable<EntityResponseType> {
    return this.http.put<IStructure>(this.resourceUrl, structure, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IStructure>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IStructure[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  queryAll(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IStructure[]>(this.resourceUrlAll, { params: options, headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  findStructure(categorieId: number, regionId: number, departementId: number, communeId: number, req?: any): any {
    const options = createRequestOption(req);
    return this.http.get<IStructure[]>(
      `${this.resourceStructureUrl}?categorieId=${categorieId}&regionId=${regionId}&departementId=${departementId}&communeId=${communeId}`,
      { params: options, headers: this.header, observe: 'response' }
    );
  }

  findStructuresByCategorie(categorieId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructure[]>(`${this.resourceUrl}/categorie/${categorieId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findStructuresByRegion(regionId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructure[]>(`${this.resourceUrl}/region/${regionId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findStructuresByDepartement(departementId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructure[]>(`${this.resourceUrl}/departement/${departementId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findStructuresByCommune(communeId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructure[]>(`${this.resourceUrl}/commune/${communeId}`, {
      headers: this.header,
      observe: 'response',
    });
  }
}

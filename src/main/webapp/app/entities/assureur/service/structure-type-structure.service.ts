import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';

type EntityResponseType = HttpResponse<IStructureTypeStructure>;
type EntityArrayResponseType = HttpResponse<IStructureTypeStructure[]>;

@Injectable({ providedIn: 'root' })
export class StructureTypeStructureService {
  public resourceUrl = SERVER_API_ADMIN_URL + 'api/structure-type-structures';
  public resourceUrlStructureTypeStructureDelete = SERVER_API_ADMIN_URL + 'api/structure-type-structures/delete';
  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(structureTypeStructure: IStructureTypeStructure): Observable<EntityResponseType> {
    return this.http.post<IStructureTypeStructure>(this.resourceUrl, structureTypeStructure, {
      headers: this.header,
      observe: 'response',
    });
  }

  update(structureTypeStructure: IStructureTypeStructure): Observable<EntityResponseType> {
    return this.http.put<IStructureTypeStructure>(this.resourceUrl, structureTypeStructure, {
      headers: this.header,
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IStructureTypeStructure>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IStructureTypeStructure[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  deleteStructureTypeStructure(structureId: number, typeStructureId: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(
      `${this.resourceUrlStructureTypeStructureDelete}?structureId=${structureId}&typeStructureId=${typeStructureId}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }
}

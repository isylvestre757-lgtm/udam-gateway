import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { IRegimeTypePlanComptable } from './regime-type-plan-comptable.model';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { IStructure } from 'app/shared/model/structure.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<IRegimeTypePlanComptable>;
type EntityArrayResponseType = HttpResponse<IRegimeTypePlanComptable[]>;
type EntityArrayStructureTypeStructResponseType = HttpResponse<IStructureTypeStructure[]>;
type EntityArrayStructureResponseType = HttpResponse<IStructure[]>;

@Injectable({ providedIn: 'root' })
export class RegimeTypePlanComptableService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/regime-type-plan-comptables';
  public resourceUrlStructTypeStruct = SERVER_API_ADMIN_URL + 'api/structure-type-structures/list';
  public resourceUrlStructure = SERVER_API_ADMIN_URL + 'api/structures/typeStructure';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(regimeTypePlanComptable: IRegimeTypePlanComptable): Observable<EntityResponseType> {
    return this.http.post<IRegimeTypePlanComptable>(this.resourceUrl, regimeTypePlanComptable, {
      headers: this.header,
      observe: 'response',
    });
  }

  update(regimeTypePlanComptable: IRegimeTypePlanComptable): Observable<EntityResponseType> {
    return this.http.put<IRegimeTypePlanComptable>(this.resourceUrl, regimeTypePlanComptable, {
      headers: this.header,
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IRegimeTypePlanComptable>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }
  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IRegimeTypePlanComptable[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  queryByStructure(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IRegimeTypePlanComptable[]>(this.resourceUrl + '/structure', {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  queryByTypeStructure(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IRegimeTypePlanComptable[]>(this.resourceUrl + '/type-structure', {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }
  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  queryStructureTypeStructure(req?: any): Observable<EntityArrayStructureTypeStructResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IStructureTypeStructure[]>(this.resourceUrlStructTypeStruct, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  queryStructures(typeStructureIds: number[]): Observable<EntityArrayStructureResponseType> {
    return this.http.get<IStructure[]>(`${this.resourceUrlStructure}/${String(typeStructureIds)}`, {
      headers: this.header,
      observe: 'response',
    });
  }
}

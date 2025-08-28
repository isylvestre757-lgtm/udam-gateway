import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { ICompteRegime } from './compte-regime.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<ICompteRegime>;
type EntityArrayResponseType = HttpResponse<ICompteRegime[]>;

@Injectable({ providedIn: 'root' })
export class CompteRegimeService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/compte-regimes';
  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(compteRegime: ICompteRegime): Observable<EntityResponseType> {
    return this.http.post<ICompteRegime>(this.resourceUrl, compteRegime, { headers: this.header, observe: 'response' });
  }

  update(compteRegime: ICompteRegime): Observable<EntityResponseType> {
    return this.http.put<ICompteRegime>(this.resourceUrl, compteRegime, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ICompteRegime>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ICompteRegime[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  findByTypeStructure(typeStructureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompteRegime[]>(`${this.resourceUrl}/type-structure/${typeStructureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  deleteCompteRegime(typeStructureId: number, gestionnaireId: number, compteId: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(
      `${this.resourceUrl}?typeStructureId=${typeStructureId}&gestionnaireId=${gestionnaireId}&compteId=${compteId}`,
      { headers: this.header, observe: 'response' }
    );
  }

  findByTypeStructureAndCompte(typeStructureId: number, compteId: number): Observable<EntityResponseType> {
    return this.http.get<ICompteRegime>(
      `${this.resourceUrl}/type-structure-compte?typeStructureId=${typeStructureId}&compteId=${compteId}`,
      { headers: this.header, observe: 'response' }
    );
  }

  findByTypeStructureAndTypePlanComptable(typeStructureId: number, typePlanComptableId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompteRegime[]>(
      `${this.resourceUrl}/type-structure/type-plan-comptable?typeStructureId=${typeStructureId}&typePlanComptableId=${typePlanComptableId}`,
      { headers: this.header, observe: 'response' }
    );
  }
}

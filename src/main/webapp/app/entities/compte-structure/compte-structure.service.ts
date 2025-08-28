import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { ICompteStructure } from './compte-structure.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ApplicationConfigService } from 'app/core/config/application-config.service';

type EntityResponseType = HttpResponse<ICompteStructure>;
type EntityArrayResponseType = HttpResponse<ICompteStructure[]>;

@Injectable({ providedIn: 'root' })
export class CompteStructureService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/compte-structures';
  public resourceUrlComptesDuBilan = SERVER_API_FINANCE_URL + 'api/compte-structures/comptesdubilan';
  public resourceUrlComptesDuBilanTypeRessource = SERVER_API_FINANCE_URL + 'api/compte-structures/comptesdubilanTypeStructure';

  private header: HttpHeaders;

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

  create(compteStructure: ICompteStructure): Observable<EntityResponseType> {
    return this.http.post<ICompteStructure>(this.resourceUrl, compteStructure, { headers: this.header, observe: 'response' });
  }

  update(compteStructure: ICompteStructure): Observable<EntityResponseType> {
    return this.http.put<ICompteStructure>(this.resourceUrl, compteStructure, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ICompteStructure>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ICompteStructure[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  findByStructure(structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompteStructure[]>(`${this.resourceUrl}/str/${structureId}`, { headers: this.header, observe: 'response' });
  }

  deleteCompteStructure(structureId: number, compteId: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}?structureId=${structureId}&compteId=${compteId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findByCompteAndStructure(structureId: number, compteId: number): Observable<EntityResponseType> {
    return this.http.get<ICompteStructure>(`${this.resourceUrl}/str/${structureId}/cpt/${compteId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  getComptesDuBilanByStrcuture(structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompteStructure[]>(`${this.resourceUrlComptesDuBilan}/${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  getComptesDuBilanByStrcutureAndTypeRessource(structureId: number, typeRessource: number, req: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ICompteStructure[]>(
      `${this.resourceUrlComptesDuBilanTypeRessource}?structureId=${structureId}&typeRessource=${typeRessource}`,
      { params: options, headers: this.header, observe: 'response' }
    );
  }
}

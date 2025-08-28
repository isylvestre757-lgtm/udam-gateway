import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_GESTAM_URL, SERVER_API_GESTUDAM_URL } from 'app/app.constants';
import { createRequestOption } from 'app/core/request/request-util';
import { IParrainageBeneficiaire } from './parrainage-beneficiaire.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';

type EntityResponseType = HttpResponse<IParrainageBeneficiaire>;
type EntityArrayResponseType = HttpResponse<IParrainageBeneficiaire[]>;

@Injectable({ providedIn: 'root' })
export class ParrainageBeneficiaireService {
  public resourceUrl = SERVER_API_GESTUDAM_URL + 'api/parrainage-beneficiaires';
  public resourceStructureUrl = SERVER_API_GESTUDAM_URL + 'api/parrainage-beneficiaires/structure';
  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(parrainageBeneficiaire: IParrainageBeneficiaire): Observable<EntityResponseType> {
    return this.http.post<IParrainageBeneficiaire>(this.resourceUrl, parrainageBeneficiaire, {
      headers: this.header,
      observe: 'response',
    });
  }

  update(parrainageBeneficiaire: IParrainageBeneficiaire): Observable<EntityResponseType> {
    return this.http.put<IParrainageBeneficiaire>(this.resourceUrl, parrainageBeneficiaire, {
      headers: this.header,
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IParrainageBeneficiaire>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IParrainageBeneficiaire[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  queryByStructure(codeStructure: string, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IParrainageBeneficiaire[]>(`${this.resourceStructureUrl}?codeStructure=${codeStructure}`, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }
}

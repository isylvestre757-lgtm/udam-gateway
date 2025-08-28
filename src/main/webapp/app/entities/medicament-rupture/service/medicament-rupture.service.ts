import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IMedicamentRupture } from '../medicament-rupture.model';
import { IMedicament } from 'app/shared/model/medicament.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IStructure } from 'app/shared/model/structure.model';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';

export type EntityResponseType = HttpResponse<IMedicamentRupture>;
export type EntityArrayResponseType = HttpResponse<IMedicamentRupture[]>;

@Injectable({ providedIn: 'root' })
export class MedicamentRuptureService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendAdmin('api/medicament-ruptures');
  public resourceUrlListeTypeStructures = this.applicationConfigService.getEndpointForBackendAdmin('api/type-structures');
  public resourceUrlListeStructures = this.applicationConfigService.getEndpointForBackendAdmin('api/structures');
  public resourceUrlMedicaments = this.applicationConfigService.getEndpointForBackendAdmin('api/medicaments');
  public resourceUrlMedicamentRuptsByGestionnaire = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/medicament-ruptures/gestionnaire'
  );
  public resourceUrlTypeStructure = this.applicationConfigService.getEndpointForBackendAdmin('api/structure-type-structures');
  public resourceUrlGestionnaireTypeStructure = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/medicament-ruptures/gestionnaire/type-structure'
  );
  private header: HttpHeaders;
  constructor(
    protected http: HttpClient,
    private applicationConfigService: ApplicationConfigService,
    private authServerProvider: AuthServerProvider
  ) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(medicamentRupture: IMedicamentRupture): Observable<EntityResponseType> {
    return this.http.post<IMedicamentRupture>(this.resourceUrl, medicamentRupture, { headers: this.header, observe: 'response' });
  }

  update(medicamentRupture: IMedicamentRupture): Observable<EntityResponseType> {
    return this.http.put<IMedicamentRupture>(this.resourceUrl, medicamentRupture, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IMedicamentRupture>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IMedicamentRupture[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  queryMedicaments(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IMedicament[]>(this.resourceUrlMedicaments, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryTypeStructures(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypeStructure[]>(this.resourceUrlListeTypeStructures, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  queryStructures(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IStructure[]>(this.resourceUrlListeStructures, { params: options, headers: this.header, observe: 'response' });
  }
  queryMedicament(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IMedicament[]>(this.resourceUrlMedicaments, { headers: this.header, params: options, observe: 'response' });
  }

  queryMedicamentExclusByGestionnaire(gestionnaireId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IMedicamentRupture[]>(`${this.resourceUrlMedicamentRuptsByGestionnaire}?gestionnaireId=${gestionnaireId}`, {
      headers: this.header,
      observe: 'response',
    });
  }
  queryStructure(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IStructureTypeStructure[]>(this.resourceUrlTypeStructure, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  queryMedicamentrupts(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IMedicamentRupture[]>(this.resourceUrlGestionnaireTypeStructure, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }
}

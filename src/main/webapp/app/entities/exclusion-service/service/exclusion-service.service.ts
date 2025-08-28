import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { createRequestOption } from 'app/core/request/request-util';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IStructure } from 'app/shared/model/structure.model';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { IExclusionService } from '../exclusion-service.model';
import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';

type EntityResponseType = HttpResponse<IExclusionService>;
type EntityArrayResponseType = HttpResponse<IExclusionService[]>;

@Injectable({ providedIn: 'root' })
export class ExclusionServiceService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendAdmin('api/exclusion-services');
  public resourceUrlListeServiceOfferts = this.applicationConfigService.getEndpointForBackendAdmin('api/service-offerts');
  public resourceUrlListeTypeStructures = this.applicationConfigService.getEndpointForBackendAdmin('api/type-structures');
  public resourceUrlListeStructures = this.applicationConfigService.getEndpointForBackendAdmin('api/structures');
  public resourceUrlListeTypeService = this.applicationConfigService.getEndpointForBackendAdmin('api/service-offerts');
  public resourceUrlServices = this.applicationConfigService.getEndpointForBackendAdmin('api/service-offerts');
  public resourceUrlServiceExclusByGestionnaire = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/exclusion-services/gestionnaire'
  );
  public resourceUrlTypeStructure = this.applicationConfigService.getEndpointForBackendAdmin('api/structure-type-structures');
  public resourceUrlGestionnaireTypeStructure = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/exclusion-services/gestionnaire/type-structure'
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

  create(exclusionService: IExclusionService): Observable<EntityResponseType> {
    return this.http.post<IExclusionService>(this.resourceUrl, exclusionService, { headers: this.header, observe: 'response' });
  }

  update(exclusionService: IExclusionService): Observable<EntityResponseType> {
    return this.http.put<IExclusionService>(this.resourceUrl, exclusionService, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IExclusionService>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IExclusionService[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  queryServiceOfferts(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IServiceOffert[]>(this.resourceUrlListeServiceOfferts, {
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

  queryTypeServices(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IServiceOffert[]>(this.resourceUrlListeTypeService, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }
  queryServices(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IServiceOffert[]>(this.resourceUrlServices, { headers: this.header, params: options, observe: 'response' });
  }

  queryServiceExclusByGestionnaire(gestionnaireId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IExclusionService[]>(`${this.resourceUrlServiceExclusByGestionnaire}?gestionnaireId=${gestionnaireId}`, {
      headers: this.header,
      observe: 'response',
    });
  }
  queryTypeStructure(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IStructureTypeStructure[]>(this.resourceUrlTypeStructure, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  queryServiceExclus(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IExclusionService[]>(this.resourceUrlGestionnaireTypeStructure, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }
}

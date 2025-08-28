import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { createRequestOption } from 'app/core/request/request-util';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IStructure } from 'app/shared/model/structure.model';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { IExclusionPrestation } from '../exclusion-prestation.model';
import { IPrestationDTO } from 'app/shared/model/prestation.model';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';

type EntityResponseType = HttpResponse<IExclusionPrestation>;
type EntityArrayResponseType = HttpResponse<IExclusionPrestation[]>;

@Injectable({ providedIn: 'root' })
export class ExclusionPrestationService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendAdmin('api/exclusion-prestations');
  public resourceUrlListePrestations = this.applicationConfigService.getEndpointForBackendAdmin('api/prestations');
  public resourceUrlListeTypeStructures = this.applicationConfigService.getEndpointForBackendAdmin('api/type-structures');
  public resourceUrlListeStructures = this.applicationConfigService.getEndpointForBackendAdmin('api/structures');
  public resourceUrlListeTypeService = this.applicationConfigService.getEndpointForBackendAdmin('api/prestations');
  public resourceUrlPrestations = this.applicationConfigService.getEndpointForBackendAdmin('api/prestations');
  public resourceUrlPrestationExclusByGestionnaire = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/exclusion-prestations/gestionnaire'
  );
  public resourceUrlTypeStructure = this.applicationConfigService.getEndpointForBackendAdmin('api/structure-type-structures');
  public resourceUrlGestionnaireTypeStructure = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/exclusion-prestations/gestionnaire/type-structure'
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

  create(exclusionPrestation: IExclusionPrestation): Observable<EntityResponseType> {
    return this.http.post<IExclusionPrestation>(this.resourceUrl, exclusionPrestation, { headers: this.header, observe: 'response' });
  }

  update(exclusionPrestation: IExclusionPrestation): Observable<EntityResponseType> {
    return this.http.put<IExclusionPrestation>(this.resourceUrl, exclusionPrestation, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IExclusionPrestation>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IExclusionPrestation[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  queryPrestations(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IPrestationDTO[]>(this.resourceUrlListePrestations, {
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

  queryPrestationExclusByGestionnaire(gestionnaireId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IExclusionPrestation[]>(`${this.resourceUrlPrestationExclusByGestionnaire}?gestionnaireId=${gestionnaireId}`, {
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

  queryPrestationExclus(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IExclusionPrestation[]>(this.resourceUrlGestionnaireTypeStructure, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }
}

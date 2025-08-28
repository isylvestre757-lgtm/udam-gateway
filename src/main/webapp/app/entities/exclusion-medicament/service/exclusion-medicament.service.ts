import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { createRequestOption } from 'app/core/request/request-util';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IStructure } from 'app/shared/model/structure.model';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { IExclusionMedicament } from '../exclusion-medicament.model';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IMedicament } from 'app/shared/model/medicament.model';

type EntityResponseType = HttpResponse<IExclusionMedicament>;
type EntityArrayResponseType = HttpResponse<IExclusionMedicament[]>;

@Injectable({ providedIn: 'root' })
export class ExclusionMedicamentService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendAdmin('api/exclusion-medicaments');
  public resourceUrlListeMedicaments = this.applicationConfigService.getEndpointForBackendAdmin('api/medicaments');
  public resourceUrlListeTypeStructures = this.applicationConfigService.getEndpointForBackendAdmin('api/type-structures');
  public resourceUrlListeStructures = this.applicationConfigService.getEndpointForBackendAdmin('api/structures');
  public resourceUrlMedicaments = this.applicationConfigService.getEndpointForBackendAdmin('api/medicaments');
  public resourceUrlMedicamentExclusByGestionnaire = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/exclusion-medicaments/gestionnaire'
  );
  public resourceUrlTypeStructure = this.applicationConfigService.getEndpointForBackendAdmin('api/structure-type-structures');
  public resourceUrlGestionnaireTypeStructure = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/exclusion-medicaments/gestionnaire/type-structure'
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

  create(exclusionMedicament: IExclusionMedicament): Observable<EntityResponseType> {
    return this.http.post<IExclusionMedicament>(this.resourceUrl, exclusionMedicament, { headers: this.header, observe: 'response' });
  }

  update(exclusionMedicament: IExclusionMedicament): Observable<EntityResponseType> {
    return this.http.put<IExclusionMedicament>(this.resourceUrl, exclusionMedicament, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IExclusionMedicament>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IExclusionMedicament[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  queryMedicaments(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IMedicament[]>(this.resourceUrlListeMedicaments, {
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
    return this.http.get<IExclusionMedicament[]>(`${this.resourceUrlMedicamentExclusByGestionnaire}?gestionnaireId=${gestionnaireId}`, {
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

  queryMedicamentExclus(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IExclusionMedicament[]>(this.resourceUrlGestionnaireTypeStructure, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }
}

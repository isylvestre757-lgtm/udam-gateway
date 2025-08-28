import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IPrestationDTO } from 'app/shared/model/prestation';
import { IMedicamentDTO } from 'app/shared/model/medicament';
import { IPrestationAvecTauxDTO } from 'app/shared/model/PrestationAvecTauxDTO';
import { getConventionPaquetBenIdentifier, IConventionPaquetBen } from '../convention-paquetBen.model';

export type EntityResponseType = HttpResponse<IConventionPaquetBen>;
export type EntityArrayResponseType = HttpResponse<IConventionPaquetBen[]>;

@Injectable({ providedIn: 'root' })
export class ConventionPaquetBenService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/convention-paquetBens');
  public resourceUrlPaquetBensByConvention = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/convention-paquetBens/convention'
  );
  public resourceUrlPaquetBensByConventionDetails = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/convention-paquetBens/convention/details'
  );
  public resourceUrlPaquetBensByStructure = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/convention-paquetBens/structure'
  );

  public resourceUrlServicesserviceIDMedicament = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/convention-paquetBens/serviceIDMedicament'
  );

  public resourceUrlServicesserviceIDMedicamentLibelle = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/convention-paquetBens/serviceIDMedicamentLibelle'
  );

  public resourceUrlServicesserviceIDPrestation = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/convention-paquetBens/serviceIDPrestation'
  );

  public resourceUrlServicesserviceIDPrestationLibelle = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/convention-paquetBens/serviceIDPrestationLibelle'
  );
  private header: HttpHeaders;

  constructor(
    protected http: HttpClient,
    private authServerProvider: AuthServerProvider,
    private applicationConfigService: ApplicationConfigService
  ) {
    // alert(this.authServerProvider.getToken());
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  queryConventionsByStructure(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IConventionPaquetBen[]>(this.resourceUrlPaquetBensByStructure, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryServiceIDMedicament(req?: any): Observable<any> {
    const options = createRequestOption(req);
    return this.http.get<IMedicamentDTO[]>(this.resourceUrlServicesserviceIDMedicament, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  /* queryServiceIDMedicamentLibelle(req?: any): Observable<any> {
    const options = createRequestOption(req);
    return this.http.get<IMedicamentAvecTauxDTO[]>(this.resourceUrlServicesserviceIDMedicamentLibelle, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }*/

  queryServiceIDPrestation(req?: any): Observable<any> {
    const options = createRequestOption(req);
    return this.http.get<IPrestationDTO[]>(this.resourceUrlServicesserviceIDPrestation, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryServiceIDPrestationLibelle(req?: any): Observable<any> {
    const options = createRequestOption(req);
    return this.http.get<IPrestationAvecTauxDTO[]>(this.resourceUrlServicesserviceIDPrestationLibelle, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryPaquetBenByConvention(conventionId: number): Observable<EntityArrayResponseType> {
    const p = new HttpParams().set('conventionId', `${conventionId}`);
    return this.http.get<IConventionPaquetBen[]>(this.resourceUrlPaquetBensByConvention, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  queryPaquetBensByConventionDetails(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);

    return this.http.get<IConventionPaquetBen[]>(this.resourceUrlPaquetBensByConventionDetails, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  create(conventionPaquetBen: IConventionPaquetBen): Observable<EntityResponseType> {
    return this.http.post<IConventionPaquetBen>(this.resourceUrl, conventionPaquetBen, { observe: 'response' });
  }

  update(conventionPaquetBen: IConventionPaquetBen): Observable<EntityResponseType> {
    return this.http.put<IConventionPaquetBen>(
      `${this.resourceUrl}/${getConventionPaquetBenIdentifier(conventionPaquetBen) as number}`,
      conventionPaquetBen,
      { observe: 'response' }
    );
  }

  partialUpdate(conventionPaquetBen: IConventionPaquetBen): Observable<EntityResponseType> {
    return this.http.patch<IConventionPaquetBen>(
      `${this.resourceUrl}/${getConventionPaquetBenIdentifier(conventionPaquetBen) as number}`,
      conventionPaquetBen,
      { observe: 'response' }
    );
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IConventionPaquetBen>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IConventionPaquetBen[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addConventionPaquetBenToCollectionIfMissing(
    conventionPaquetBenCollection: IConventionPaquetBen[],
    ...conventionPaquetBensToCheck: (IConventionPaquetBen | null | undefined)[]
  ): IConventionPaquetBen[] {
    const conventionPaquetBens: IConventionPaquetBen[] = conventionPaquetBensToCheck.filter(isPresent);
    if (conventionPaquetBens.length > 0) {
      const conventionPaquetBenCollectionIdentifiers = conventionPaquetBenCollection.map(
        conventionPaquetBenItem => getConventionPaquetBenIdentifier(conventionPaquetBenItem)!
      );
      const conventionPaquetBensToAdd = conventionPaquetBens.filter(conventionPaquetBenItem => {
        const conventionPaquetBenIdentifier = getConventionPaquetBenIdentifier(conventionPaquetBenItem);
        if (conventionPaquetBenIdentifier == null || conventionPaquetBenCollectionIdentifiers.includes(conventionPaquetBenIdentifier)) {
          return false;
        }
        conventionPaquetBenCollectionIdentifiers.push(conventionPaquetBenIdentifier);
        return true;
      });
      return [...conventionPaquetBensToAdd, ...conventionPaquetBenCollection];
    }
    return conventionPaquetBenCollection;
  }
}

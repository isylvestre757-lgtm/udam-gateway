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
import { getConventionForfaitIdentifier, IConventionForfait } from '../convention-forfait.model';
import { IConventionPaquetBen } from 'app/entities/convention-paquetBen/convention-paquetBen.model';

export type EntityResponseType = HttpResponse<IConventionForfait>;
export type EntityArrayResponseType = HttpResponse<IConventionForfait[]>;

export type EntityResponsePaquetBenType = HttpResponse<IConventionPaquetBen>;
export type EntityArrayResponsePaquetBenType = HttpResponse<IConventionPaquetBen[]>;

@Injectable({ providedIn: 'root' })
export class ConventionForfaitService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/convention-forfaits');
  public resourceUrlForfaitsByConvention = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/convention-forfaits/convention'
  );

  public resourceUrlPaquetBensByConvention = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/convention-paquetBens/convention'
  );

  public resourceUrlForfaitsByConventionDetails = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/convention-forfaits/convention/details'
  );
  public resourceUrlForfaitsByStructure = this.applicationConfigService.getEndpointForBackendGestudam('api/convention-forfaits/structure');

  public resourceUrlServicesserviceIDMedicament = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/convention-forfaits/serviceIDMedicament'
  );

  public resourceUrlServicesserviceIDMedicamentLibelle = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/convention-forfaits/serviceIDMedicamentLibelle'
  );

  public resourceUrlServicesserviceIDPrestation = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/convention-forfaits/serviceIDPrestation'
  );

  public resourceUrlServicesserviceIDPrestationLibelle = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/convention-forfaits/serviceIDPrestationLibelle'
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
    return this.http.get<IConventionForfait[]>(this.resourceUrlForfaitsByStructure, {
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

  queryForfaitByConvention(conventionId: number): Observable<EntityArrayResponseType> {
    const p = new HttpParams().set('conventionId', `${conventionId}`);
    return this.http.get<IConventionForfait[]>(this.resourceUrlForfaitsByConvention, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  queryPaquetBenByConvention(conventionId: number): Observable<EntityArrayResponsePaquetBenType> {
    const p = new HttpParams().set('conventionId', `${conventionId}`);
    return this.http.get<IConventionPaquetBen[]>(this.resourceUrlPaquetBensByConvention, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  queryForfaitsByConventionDetails(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);

    return this.http.get<IConventionForfait[]>(this.resourceUrlForfaitsByConventionDetails, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  create(conventionForfait: IConventionForfait): Observable<EntityResponseType> {
    return this.http.post<IConventionForfait>(this.resourceUrl, conventionForfait, { observe: 'response' });
  }

  update(conventionForfait: IConventionForfait): Observable<EntityResponseType> {
    return this.http.put<IConventionForfait>(
      `${this.resourceUrl}/${getConventionForfaitIdentifier(conventionForfait) as number}`,
      conventionForfait,
      { observe: 'response' }
    );
  }

  partialUpdate(conventionForfait: IConventionForfait): Observable<EntityResponseType> {
    return this.http.patch<IConventionForfait>(
      `${this.resourceUrl}/${getConventionForfaitIdentifier(conventionForfait) as number}`,
      conventionForfait,
      { observe: 'response' }
    );
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IConventionForfait>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IConventionForfait[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addConventionForfaitToCollectionIfMissing(
    conventionForfaitCollection: IConventionForfait[],
    ...conventionForfaitsToCheck: (IConventionForfait | null | undefined)[]
  ): IConventionForfait[] {
    const conventionForfaits: IConventionForfait[] = conventionForfaitsToCheck.filter(isPresent);
    if (conventionForfaits.length > 0) {
      const conventionForfaitCollectionIdentifiers = conventionForfaitCollection.map(
        conventionForfaitItem => getConventionForfaitIdentifier(conventionForfaitItem)!
      );
      const conventionForfaitsToAdd = conventionForfaits.filter(conventionForfaitItem => {
        const conventionForfaitIdentifier = getConventionForfaitIdentifier(conventionForfaitItem);
        if (conventionForfaitIdentifier == null || conventionForfaitCollectionIdentifiers.includes(conventionForfaitIdentifier)) {
          return false;
        }
        conventionForfaitCollectionIdentifiers.push(conventionForfaitIdentifier);
        return true;
      });
      return [...conventionForfaitsToAdd, ...conventionForfaitCollection];
    }
    return conventionForfaitCollection;
  }
}

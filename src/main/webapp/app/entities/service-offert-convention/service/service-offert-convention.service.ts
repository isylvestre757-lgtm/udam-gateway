import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IServiceOffertConvention, getServiceOffertConventionIdentifier } from '../service-offert-convention.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';

export type EntityResponseType = HttpResponse<IServiceOffertConvention>;
export type EntityArrayResponseType = HttpResponse<IServiceOffertConvention[]>;

@Injectable({ providedIn: 'root' })
export class ServiceOffertConventionService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/service-offert-conventions');
  public resourceUrlServiceOffertsByConvention = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/service-conventions/convention'
  );

  public resourceUrlServiceOffertsByConventionDetails = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/service-conventions/convention/details'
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

  queryServiceOffertsByConvention(conventionId: number): Observable<EntityArrayResponseType> {
    const p = new HttpParams().set('conventionId', `${conventionId}`);
    return this.http.get<IServiceOffertConvention[]>(this.resourceUrlServiceOffertsByConvention, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  queryServiceOffertsByConventionDetails(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);

    return this.http.get<IServiceOffertConvention[]>(this.resourceUrlServiceOffertsByConventionDetails, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  create(serviceOffertConvention: IServiceOffertConvention): Observable<EntityResponseType> {
    return this.http.post<IServiceOffertConvention>(this.resourceUrl, serviceOffertConvention, { observe: 'response' });
  }

  update(serviceOffertConvention: IServiceOffertConvention): Observable<EntityResponseType> {
    return this.http.put<IServiceOffertConvention>(
      `${this.resourceUrl}/${getServiceOffertConventionIdentifier(serviceOffertConvention) as number}`,
      serviceOffertConvention,
      { observe: 'response' }
    );
  }

  partialUpdate(serviceOffertConvention: IServiceOffertConvention): Observable<EntityResponseType> {
    return this.http.patch<IServiceOffertConvention>(
      `${this.resourceUrl}/${getServiceOffertConventionIdentifier(serviceOffertConvention) as number}`,
      serviceOffertConvention,
      { observe: 'response' }
    );
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IServiceOffertConvention>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IServiceOffertConvention[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addServiceOffertConventionToCollectionIfMissing(
    serviceOffertConventionCollection: IServiceOffertConvention[],
    ...serviceOffertConventionsToCheck: (IServiceOffertConvention | null | undefined)[]
  ): IServiceOffertConvention[] {
    const serviceOffertConventions: IServiceOffertConvention[] = serviceOffertConventionsToCheck.filter(isPresent);
    if (serviceOffertConventions.length > 0) {
      const serviceOffertConventionCollectionIdentifiers = serviceOffertConventionCollection.map(
        serviceOffertConventionItem => getServiceOffertConventionIdentifier(serviceOffertConventionItem)!
      );
      const serviceOffertConventionsToAdd = serviceOffertConventions.filter(serviceOffertConventionItem => {
        const serviceOffertConventionIdentifier = getServiceOffertConventionIdentifier(serviceOffertConventionItem);
        if (
          serviceOffertConventionIdentifier == null ||
          serviceOffertConventionCollectionIdentifiers.includes(serviceOffertConventionIdentifier)
        ) {
          return false;
        }
        serviceOffertConventionCollectionIdentifiers.push(serviceOffertConventionIdentifier);
        return true;
      });
      return [...serviceOffertConventionsToAdd, ...serviceOffertConventionCollection];
    }
    return serviceOffertConventionCollection;
  }
}

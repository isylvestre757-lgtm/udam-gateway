import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IPaquetSoinServiceOffert, getPaquetSoinServiceOffertIdentifier } from '../paquet-soin-service-offert.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IPrestationDTO } from 'app/shared/model/prestation';
import { IMedicamentDTO } from 'app/shared/model/medicament';
import { IPrestationAvecTauxDTO } from 'app/shared/model/PrestationAvecTauxDTO';
import { IMedicamentAvecTauxDTO } from 'app/shared/model/MedicamentAvecTauxDTO';

export type EntityResponseType = HttpResponse<IPaquetSoinServiceOffert>;
export type EntityArrayResponseType = HttpResponse<IPaquetSoinServiceOffert[]>;

@Injectable({ providedIn: 'root' })
export class PaquetSoinServiceOffertService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/paquet-soin-service-offerts');
  public resourceUrlServiceOffertsByPaquetSoin = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-service-offerts/paquet-soin'
  );
  public resourceUrlServiceOffertsByPaquetSoinDetails = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-service-offerts/paquet-soin/details'
  );

  public resourceUrlServicesOffertsByTypeStructure = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-service-offerts/type-structure'
  );

  public resourceUrlServicesOfferts = this.applicationConfigService.getEndpointForBackendGestudam('api/paquet-soin-service-offerts');

  public resourceUrlServicesserviceIDMedicament = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-service-offerts/serviceIDMedicament'
  );

  public resourceUrlServicesserviceIDMedicamentLibelle = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-service-offerts/serviceIDMedicamentLibelle'
  );

  public resourceUrlServicesserviceIDPrestation = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-service-offerts/serviceIDPrestation'
  );

  public resourceUrlServicesserviceIDPrestationLibelle = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-service-offerts/serviceIDPrestationLibelle'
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

  queryServicesOfferts(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IPaquetSoinServiceOffert[]>(this.resourceUrlServicesOfferts, {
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

  queryServiceIDMedicamentLibelle(req?: any): Observable<any> {
    const options = createRequestOption(req);
    return this.http.get<IMedicamentAvecTauxDTO[]>(this.resourceUrlServicesserviceIDMedicamentLibelle, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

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

  queryServiceOffertsByPaquetSoins(paquetSoinId: number): Observable<EntityArrayResponseType> {
    const p = new HttpParams().set('paquetSoinId', `${paquetSoinId}`);

    return this.http.get<IPaquetSoinServiceOffert[]>(this.resourceUrlServiceOffertsByPaquetSoin, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  queryServiceOffertsByPaquetSoinsDetails(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);

    return this.http.get<IPaquetSoinServiceOffert[]>(this.resourceUrlServiceOffertsByPaquetSoinDetails, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  create(paquetSoinServiceOffert: IPaquetSoinServiceOffert): Observable<EntityResponseType> {
    return this.http.post<IPaquetSoinServiceOffert>(this.resourceUrl, paquetSoinServiceOffert, { observe: 'response' });
  }

  update(paquetSoinServiceOffert: IPaquetSoinServiceOffert): Observable<EntityResponseType> {
    return this.http.put<IPaquetSoinServiceOffert>(
      `${this.resourceUrl}/${getPaquetSoinServiceOffertIdentifier(paquetSoinServiceOffert) as number}`,
      paquetSoinServiceOffert,
      { observe: 'response' }
    );
  }

  partialUpdate(paquetSoinServiceOffert: IPaquetSoinServiceOffert): Observable<EntityResponseType> {
    return this.http.patch<IPaquetSoinServiceOffert>(
      `${this.resourceUrl}/${getPaquetSoinServiceOffertIdentifier(paquetSoinServiceOffert) as number}`,
      paquetSoinServiceOffert,
      { observe: 'response' }
    );
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IPaquetSoinServiceOffert>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IPaquetSoinServiceOffert[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addPaquetSoinServiceOffertToCollectionIfMissing(
    paquetSoinServiceOffertCollection: IPaquetSoinServiceOffert[],
    ...paquetSoinServiceOffertsToCheck: (IPaquetSoinServiceOffert | null | undefined)[]
  ): IPaquetSoinServiceOffert[] {
    const paquetSoinServiceOfferts: IPaquetSoinServiceOffert[] = paquetSoinServiceOffertsToCheck.filter(isPresent);
    if (paquetSoinServiceOfferts.length > 0) {
      const paquetSoinServiceOffertCollectionIdentifiers = paquetSoinServiceOffertCollection.map(
        paquetSoinServiceOffertItem => getPaquetSoinServiceOffertIdentifier(paquetSoinServiceOffertItem)!
      );
      const paquetSoinServiceOffertsToAdd = paquetSoinServiceOfferts.filter(paquetSoinServiceOffertItem => {
        const paquetSoinServiceOffertIdentifier = getPaquetSoinServiceOffertIdentifier(paquetSoinServiceOffertItem);
        if (
          paquetSoinServiceOffertIdentifier == null ||
          paquetSoinServiceOffertCollectionIdentifiers.includes(paquetSoinServiceOffertIdentifier)
        ) {
          return false;
        }
        paquetSoinServiceOffertCollectionIdentifiers.push(paquetSoinServiceOffertIdentifier);
        return true;
      });
      return [...paquetSoinServiceOffertsToAdd, ...paquetSoinServiceOffertCollection];
    }
    return paquetSoinServiceOffertCollection;
  }
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IPaquetSoinUnitePrestation, getPaquetSoinUnitePrestationIdentifier } from '../paquet-soin-unite-prestation.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IPrestationDTO } from 'app/shared/model/prestation';
import { IMedicamentDTO } from 'app/shared/model/medicament';
import { IPrestationAvecTauxDTO } from 'app/shared/model/PrestationAvecTauxDTO';
import { IMedicamentAvecTauxDTO } from 'app/shared/model/MedicamentAvecTauxDTO';

export type EntityResponseType = HttpResponse<IPaquetSoinUnitePrestation>;
export type EntityArrayResponseType = HttpResponse<IPaquetSoinUnitePrestation[]>;

@Injectable({ providedIn: 'root' })
export class PaquetSoinUnitePrestationService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/paquet-soin-unite-prestations');
  public resourceUrlUnitePrestationsByPaquetSoin = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-unite-prestations/paquet-soin'
  );
  public resourceUrlUnitePrestationsByPaquetSoinDetails = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-unite-prestations/paquet-soin/details'
  );

  public resourceUrlServicesOffertsByTypeStructure = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-unite-prestations/type-structure'
  );

  public resourceUrlServicesOfferts = this.applicationConfigService.getEndpointForBackendGestudam('api/paquet-soin-unite-prestations');

  public resourceUrlServicesserviceIDMedicament = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-unite-prestations/serviceIDMedicament'
  );

  public resourceUrlServicesserviceIDMedicamentLibelle = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-unite-prestations/serviceIDMedicamentLibelle'
  );

  public resourceUrlServicesserviceIDPrestation = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-unite-prestations/serviceIDPrestation'
  );

  public resourceUrlServicesserviceIDPrestationLibelle = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/paquet-soin-unite-prestations/serviceIDPrestationLibelle'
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
    return this.http.get<IPaquetSoinUnitePrestation[]>(this.resourceUrlServicesOfferts, {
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

  queryUnitePrestationsByPaquetSoins(paquetSoinId: number): Observable<EntityArrayResponseType> {
    const p = new HttpParams().set('paquetSoinId', `${paquetSoinId}`);

    return this.http.get<IPaquetSoinUnitePrestation[]>(this.resourceUrlUnitePrestationsByPaquetSoin, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  queryUnitePrestationsByPaquetSoinsDetails(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);

    return this.http.get<IPaquetSoinUnitePrestation[]>(this.resourceUrlUnitePrestationsByPaquetSoinDetails, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  create(paquetSoinUnitePrestation: IPaquetSoinUnitePrestation): Observable<EntityResponseType> {
    return this.http.post<IPaquetSoinUnitePrestation>(this.resourceUrl, paquetSoinUnitePrestation, { observe: 'response' });
  }

  update(paquetSoinUnitePrestation: IPaquetSoinUnitePrestation): Observable<EntityResponseType> {
    return this.http.put<IPaquetSoinUnitePrestation>(
      `${this.resourceUrl}/${getPaquetSoinUnitePrestationIdentifier(paquetSoinUnitePrestation) as number}`,
      paquetSoinUnitePrestation,
      { observe: 'response' }
    );
  }

  partialUpdate(paquetSoinUnitePrestation: IPaquetSoinUnitePrestation): Observable<EntityResponseType> {
    return this.http.patch<IPaquetSoinUnitePrestation>(
      `${this.resourceUrl}/${getPaquetSoinUnitePrestationIdentifier(paquetSoinUnitePrestation) as number}`,
      paquetSoinUnitePrestation,
      { observe: 'response' }
    );
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IPaquetSoinUnitePrestation>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IPaquetSoinUnitePrestation[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addPaquetSoinUnitePrestationToCollectionIfMissing(
    paquetSoinUnitePrestationCollection: IPaquetSoinUnitePrestation[],
    ...paquetSoinUnitePrestationsToCheck: (IPaquetSoinUnitePrestation | null | undefined)[]
  ): IPaquetSoinUnitePrestation[] {
    const paquetSoinUnitePrestations: IPaquetSoinUnitePrestation[] = paquetSoinUnitePrestationsToCheck.filter(isPresent);
    if (paquetSoinUnitePrestations.length > 0) {
      const paquetSoinUnitePrestationCollectionIdentifiers = paquetSoinUnitePrestationCollection.map(
        paquetSoinUnitePrestationItem => getPaquetSoinUnitePrestationIdentifier(paquetSoinUnitePrestationItem)!
      );
      const paquetSoinUnitePrestationsToAdd = paquetSoinUnitePrestations.filter(paquetSoinUnitePrestationItem => {
        const paquetSoinUnitePrestationIdentifier = getPaquetSoinUnitePrestationIdentifier(paquetSoinUnitePrestationItem);
        if (
          paquetSoinUnitePrestationIdentifier == null ||
          paquetSoinUnitePrestationCollectionIdentifiers.includes(paquetSoinUnitePrestationIdentifier)
        ) {
          return false;
        }
        paquetSoinUnitePrestationCollectionIdentifiers.push(paquetSoinUnitePrestationIdentifier);
        return true;
      });
      return [...paquetSoinUnitePrestationsToAdd, ...paquetSoinUnitePrestationCollection];
    }
    return paquetSoinUnitePrestationCollection;
  }
}

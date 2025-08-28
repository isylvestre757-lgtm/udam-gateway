import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITypeBeneficiairePaquetSoin, getTypeBeneficiairePaquetSoinIdentifier } from '../type-beneficiaire-paquet-soin.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IPrestationDTO } from 'app/shared/model/prestation';
import { IMedicamentDTO } from 'app/shared/model/medicament';
import { IPrestationAvecTauxDTO } from 'app/shared/model/PrestationAvecTauxDTO';
export type EntityResponseType = HttpResponse<ITypeBeneficiairePaquetSoin>;
export type EntityArrayResponseType = HttpResponse<ITypeBeneficiairePaquetSoin[]>;

@Injectable({ providedIn: 'root' })
export class TypeBeneficiairePaquetSoinService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/type-beneficiaire-paquet-soins');
  public resourceUrlPaquetSoinsByTypeBeneficiaire = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaire-paquet-soins/type-beneficiaire'
  );
  public resourceUrlPaquetSoinsByTypeBeneficiaireDetails = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaire-paquet-soins/type-beneficiaire/details'
  );
  public resourceUrlPaquetSoinsByStructure = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaire-paquet-soins/structure'
  );

  public resourceUrlServicesserviceIDMedicament = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaire-paquet-soins/serviceIDMedicament'
  );

  public resourceUrlServicesserviceIDMedicamentLibelle = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaire-paquet-soins/serviceIDMedicamentLibelle'
  );

  public resourceUrlServicesserviceIDPrestation = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaire-paquet-soins/serviceIDPrestation'
  );

  public resourceUrlServicesserviceIDPrestationLibelle = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaire-paquet-soins/serviceIDPrestationLibelle'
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

  queryTypeBeneficiairesByStructure(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypeBeneficiairePaquetSoin[]>(this.resourceUrlPaquetSoinsByStructure, {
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

  queryPaquetSoinsByTypeBeneficiaire(paquetSoinId: number): Observable<EntityArrayResponseType> {
    const p = new HttpParams().set('paquetSoinId', `${paquetSoinId}`);

    return this.http.get<ITypeBeneficiairePaquetSoin[]>(this.resourceUrlPaquetSoinsByTypeBeneficiaire, {
      headers: this.header,
      params: p,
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

  queryPaquetSoinByTypeBeneficiaire(typeBeneficiaireId: number): Observable<EntityArrayResponseType> {
    const p = new HttpParams().set('typeBeneficiaireId', `${typeBeneficiaireId}`);

    return this.http.get<ITypeBeneficiairePaquetSoin[]>(this.resourceUrlPaquetSoinsByTypeBeneficiaire, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  queryPaquetSoinsByTypeBeneficiairesDetails(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);

    return this.http.get<ITypeBeneficiairePaquetSoin[]>(this.resourceUrlPaquetSoinsByTypeBeneficiaireDetails, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  create(typeBeneficiairePaquetSoin: ITypeBeneficiairePaquetSoin): Observable<EntityResponseType> {
    return this.http.post<ITypeBeneficiairePaquetSoin>(this.resourceUrl, typeBeneficiairePaquetSoin, { observe: 'response' });
  }

  update(typeBeneficiairePaquetSoin: ITypeBeneficiairePaquetSoin): Observable<EntityResponseType> {
    return this.http.put<ITypeBeneficiairePaquetSoin>(
      `${this.resourceUrl}/${getTypeBeneficiairePaquetSoinIdentifier(typeBeneficiairePaquetSoin) as number}`,
      typeBeneficiairePaquetSoin,
      { observe: 'response' }
    );
  }

  partialUpdate(typeBeneficiairePaquetSoin: ITypeBeneficiairePaquetSoin): Observable<EntityResponseType> {
    return this.http.patch<ITypeBeneficiairePaquetSoin>(
      `${this.resourceUrl}/${getTypeBeneficiairePaquetSoinIdentifier(typeBeneficiairePaquetSoin) as number}`,
      typeBeneficiairePaquetSoin,
      { observe: 'response' }
    );
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ITypeBeneficiairePaquetSoin>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypeBeneficiairePaquetSoin[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTypeBeneficiairePaquetSoinToCollectionIfMissing(
    typeBeneficiairePaquetSoinCollection: ITypeBeneficiairePaquetSoin[],
    ...typeBeneficiairePaquetSoinsToCheck: (ITypeBeneficiairePaquetSoin | null | undefined)[]
  ): ITypeBeneficiairePaquetSoin[] {
    const typeBeneficiairePaquetSoins: ITypeBeneficiairePaquetSoin[] = typeBeneficiairePaquetSoinsToCheck.filter(isPresent);
    if (typeBeneficiairePaquetSoins.length > 0) {
      const typeBeneficiairePaquetSoinCollectionIdentifiers = typeBeneficiairePaquetSoinCollection.map(
        typeBeneficiairePaquetSoinItem => getTypeBeneficiairePaquetSoinIdentifier(typeBeneficiairePaquetSoinItem)!
      );
      const typeBeneficiairePaquetSoinsToAdd = typeBeneficiairePaquetSoins.filter(typeBeneficiairePaquetSoinItem => {
        const typeBeneficiairePaquetSoinIdentifier = getTypeBeneficiairePaquetSoinIdentifier(typeBeneficiairePaquetSoinItem);
        if (
          typeBeneficiairePaquetSoinIdentifier == null ||
          typeBeneficiairePaquetSoinCollectionIdentifiers.includes(typeBeneficiairePaquetSoinIdentifier)
        ) {
          return false;
        }
        typeBeneficiairePaquetSoinCollectionIdentifiers.push(typeBeneficiairePaquetSoinIdentifier);
        return true;
      });
      return [...typeBeneficiairePaquetSoinsToAdd, ...typeBeneficiairePaquetSoinCollection];
    }
    return typeBeneficiairePaquetSoinCollection;
  }
}

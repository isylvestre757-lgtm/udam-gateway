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
import { getTypeBeneficiaireForfaitIdentifier, ITypeBeneficiaireForfait } from '../type-beneficiaire-forfait.model';

export type EntityResponseType = HttpResponse<ITypeBeneficiaireForfait>;
export type EntityArrayResponseType = HttpResponse<ITypeBeneficiaireForfait[]>;

@Injectable({ providedIn: 'root' })
export class TypeBeneficiaireForfaitService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/type-beneficiaire-forfaits');
  public resourceUrlForfaitsByTypeBeneficiaire = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaire-forfaits/type-beneficiaire'
  );
  public resourceUrlForfaitsByTypeBeneficiaireDetails = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaire-forfaits/type-beneficiaire/details'
  );
  public resourceUrlForfaitsByStructure = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaire-forfaits/structure'
  );

  public resourceUrlServicesserviceIDMedicament = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaire-forfaits/serviceIDMedicament'
  );

  public resourceUrlServicesserviceIDMedicamentLibelle = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaire-forfaits/serviceIDMedicamentLibelle'
  );

  public resourceUrlServicesserviceIDPrestation = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaire-forfaits/serviceIDPrestation'
  );

  public resourceUrlServicesserviceIDPrestationLibelle = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/type-beneficiaire-forfaits/serviceIDPrestationLibelle'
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
    return this.http.get<ITypeBeneficiaireForfait[]>(this.resourceUrlForfaitsByStructure, {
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

  queryForfaitByTypeBeneficiaire(typeBeneficiaireId: number): Observable<EntityArrayResponseType> {
    const p = new HttpParams().set('typeBeneficiaireId', `${typeBeneficiaireId}`);

    return this.http.get<ITypeBeneficiaireForfait[]>(this.resourceUrlForfaitsByTypeBeneficiaire, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  queryForfaitsByTypeBeneficiairesDetails(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);

    return this.http.get<ITypeBeneficiaireForfait[]>(this.resourceUrlForfaitsByTypeBeneficiaireDetails, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  create(typeBeneficiaireForfait: ITypeBeneficiaireForfait): Observable<EntityResponseType> {
    return this.http.post<ITypeBeneficiaireForfait>(this.resourceUrl, typeBeneficiaireForfait, { observe: 'response' });
  }

  update(typeBeneficiaireForfait: ITypeBeneficiaireForfait): Observable<EntityResponseType> {
    return this.http.put<ITypeBeneficiaireForfait>(
      `${this.resourceUrl}/${getTypeBeneficiaireForfaitIdentifier(typeBeneficiaireForfait) as number}`,
      typeBeneficiaireForfait,
      { observe: 'response' }
    );
  }

  partialUpdate(typeBeneficiaireForfait: ITypeBeneficiaireForfait): Observable<EntityResponseType> {
    return this.http.patch<ITypeBeneficiaireForfait>(
      `${this.resourceUrl}/${getTypeBeneficiaireForfaitIdentifier(typeBeneficiaireForfait) as number}`,
      typeBeneficiaireForfait,
      { observe: 'response' }
    );
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ITypeBeneficiaireForfait>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypeBeneficiaireForfait[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTypeBeneficiaireForfaitToCollectionIfMissing(
    typeBeneficiaireForfaitCollection: ITypeBeneficiaireForfait[],
    ...typeBeneficiaireForfaitsToCheck: (ITypeBeneficiaireForfait | null | undefined)[]
  ): ITypeBeneficiaireForfait[] {
    const typeBeneficiaireForfaits: ITypeBeneficiaireForfait[] = typeBeneficiaireForfaitsToCheck.filter(isPresent);
    if (typeBeneficiaireForfaits.length > 0) {
      const typeBeneficiaireForfaitCollectionIdentifiers = typeBeneficiaireForfaitCollection.map(
        typeBeneficiaireForfaitItem => getTypeBeneficiaireForfaitIdentifier(typeBeneficiaireForfaitItem)!
      );
      const typeBeneficiaireForfaitsToAdd = typeBeneficiaireForfaits.filter(typeBeneficiaireForfaitItem => {
        const typeBeneficiaireForfaitIdentifier = getTypeBeneficiaireForfaitIdentifier(typeBeneficiaireForfaitItem);
        if (
          typeBeneficiaireForfaitIdentifier == null ||
          typeBeneficiaireForfaitCollectionIdentifiers.includes(typeBeneficiaireForfaitIdentifier)
        ) {
          return false;
        }
        typeBeneficiaireForfaitCollectionIdentifiers.push(typeBeneficiaireForfaitIdentifier);
        return true;
      });
      return [...typeBeneficiaireForfaitsToAdd, ...typeBeneficiaireForfaitCollection];
    }
    return typeBeneficiaireForfaitCollection;
  }
}

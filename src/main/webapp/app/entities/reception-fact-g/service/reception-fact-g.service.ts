import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { getFactGIdentifier } from '../../../shared/model/facture-globale.model';
import { AuthServerProvider } from '../../../core/auth/auth-jwt.service';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IBeneficiaire } from '../../beneficiaire/beneficiaire.model';

export type EntityResponseType = HttpResponse<IFactureGlobale>;

export type EntityResponseTypeNumber = HttpResponse<number>;
export type EntityResponseBeneficiaireType = HttpResponse<IBeneficiaire>;
export type EntityArrayResponseType = HttpResponse<IFactureGlobale[]>;
type EntityArrayResponseIndivType = HttpResponse<IFactureIndividuel[]>;

@Injectable({ providedIn: 'root' })
export class ReceptionFactGService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales');
  public resourceUrlUdam = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/udam');
  public resourceUrlFactureIndivsByFactureGlobale = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-individuels/udam/facture-globale'
  );

  public resourceUrlFactureGlobaleByRegionId = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/byRegionID');

  public resourceUrlBeneficiaire = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires');

  private header: HttpHeaders;
  constructor(
    protected http: HttpClient,
    private authServerProvider: AuthServerProvider,
    private applicationConfigService: ApplicationConfigService
  ) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(receptionFactG: IFactureGlobale): Observable<EntityResponseType> {
    return this.http.post<IFactureGlobale>(this.resourceUrl, receptionFactG, { observe: 'response' });
  }

  update(factureGlobale: IFactureGlobale): Observable<EntityResponseType> {
    return this.http.put<IFactureGlobale>(`${this.resourceUrl}`, factureGlobale, {
      headers: this.header,
      observe: 'response',
    });
  }

  getCountFGEnvoye(req?: any): Observable<EntityResponseTypeNumber> {
    const options = createRequestOption(req);
    return this.http.get<number>(`${this.resourceUrl}/countFGEnvoye`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  getCountFGEnTraitement(req?: any): Observable<EntityResponseTypeNumber> {
    const options = createRequestOption(req);
    return this.http.get<number>(`${this.resourceUrl}/countFGEnTraitement`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  getCountFGRegle(req?: any): Observable<EntityResponseTypeNumber> {
    const options = createRequestOption(req);
    return this.http.get<number>(`${this.resourceUrl}/countFGRegle`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  /* update(saisieFactG: IFactureGlobale): Observable<EntityResponseType> {
    return this.http.put<IFactureGlobale>(`${this.resourceUrl}`, saisieFactG, {
      headers: this.header,
      observe: 'response',
    });
  }*/

  getFactureIndivsByFactureGlobale(req?: any): Observable<EntityArrayResponseIndivType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureIndividuel[]>(`${this.resourceUrlFactureIndivsByFactureGlobale}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  getFactureGlobaleByRegionId(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureGlobale[]>(`${this.resourceUrlFactureGlobaleByRegionId}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IFactureGlobale>(`${this.resourceUrlUdam}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  findBen(id: number): Observable<EntityResponseBeneficiaireType> {
    return this.http
      .get<IFactureGlobale>(`${this.resourceUrlBeneficiaire}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  /* getBeneficiaireByFactureIndividuel(personnephysiqueId?: number): Observable<EntityResponseBeneficiaireType> {
    return this.http.get<IBeneficiaire[]>(`${this.resourceUrlBeneficiaire}?personnephysiqueId=${personnephysiqueId}`, {
      headers: this.header,
      observe: 'response',
    });
  }*/

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureGlobale[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addReceptionFactGToCollectionIfMissing(
    receptionFactGCollection: IFactureGlobale[],
    ...receptionFactGSToCheck: (IFactureGlobale | null | undefined)[]
  ): IFactureGlobale[] {
    const receptionFactGS: IFactureGlobale[] = receptionFactGSToCheck.filter(isPresent);
    if (receptionFactGS.length > 0) {
      const receptionFactGCollectionIdentifiers = receptionFactGCollection.map(
        receptionFactGItem => getFactGIdentifier(receptionFactGItem)!
      );
      const receptionFactGSToAdd = receptionFactGS.filter(receptionFactGItem => {
        const receptionFactGIdentifier = getFactGIdentifier(receptionFactGItem);
        if (receptionFactGIdentifier == null || receptionFactGCollectionIdentifiers.includes(receptionFactGIdentifier)) {
          return false;
        }
        receptionFactGCollectionIdentifiers.push(receptionFactGIdentifier);
        return true;
      });
      return [...receptionFactGSToAdd, ...receptionFactGCollection];
    }
    return receptionFactGCollection;
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateDebut = res.body.dateDebut != null ? dayjs(res.body.dateDebut) : null;
      res.body.dateFin = res.body.dateFin != null ? dayjs(res.body.dateFin) : null;
      res.body.insertDate = res.body.insertDate != null ? dayjs(res.body.insertDate) : null;
      res.body.updateDate = res.body.updateDate != null ? dayjs(res.body.updateDate) : null;
      res.body.dateEmission = res.body.dateEmission != null ? dayjs(res.body.dateEmission) : null;
      res.body.dateReception = res.body.dateReception != null ? dayjs(res.body.dateReception) : null;
    }
    return res;
  }
}

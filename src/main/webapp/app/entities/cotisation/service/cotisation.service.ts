import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ICotisation, getCotisationIdentifier } from '../cotisation.model';
import { ICotisationOperation } from 'app/shared/model/cotisation-operation.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { SERVER_API_GESTUDAM_URL, SERVER_API_URL } from 'app/app.constants';
import { IAdhesion } from 'app/shared/model/adhesion.model';

export type EntityResponseType = HttpResponse<ICotisation>;
export type EntityArrayResponseType = HttpResponse<ICotisation[]>;
type EntityResponseType1 = HttpResponse<number>;

@Injectable({ providedIn: 'root' })
export class CotisationService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/cotisations');
  public resourceUrlBenef = this.applicationConfigService.getEndpointForBackendGestudam('api/cotisations/benef');
  public resourceUrlCotValid = this.applicationConfigService.getEndpointForBackendGestudam('api/cotisations/valid');
  public resourceUrlCotValidActif = this.applicationConfigService.getEndpointForBackendGestudam('api/cotisations/validActif');
  public resourceUrlAllCotValid = this.applicationConfigService.getEndpointForBackendGestudam('api/allCotisations/valid');

  public resourceUrlPaiementCotisationAvance = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/cotisations/paiement-avance-cotisation'
  );

  public resourceUrlPaiementCotisationRenouvellement = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/cotisations/paiement-avance-renouvellement'
  );

  public resourceUrlNbreCotisationByMembre = this.applicationConfigService.getEndpointForBackendGestudam('api/cotisations/nbre-cotisation');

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

  create(cotisation: ICotisation, adhesionId: number): Observable<EntityResponseType> {
    console.log('dans le create');
    const copy = this.convertDateFromClient(cotisation);
    return this.http
      .post<ICotisation>(`${this.resourceUrl}/${adhesionId}`, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  findCotisationByCodeAssure(req?: any): Observable<EntityResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ICotisation>(this.resourceUrl + '/codeAssure', { params: options, headers: this.header, observe: 'response' });
  }

  createCotBen(cotisation: ICotisation, beneficiaireId: number): Observable<EntityResponseType> {
    console.log('dans le create');
    const copy = this.convertDateFromClient1(cotisation);
    return this.http
      .post<ICotisation>(`${this.resourceUrlBenef}/${beneficiaireId}`, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  paiementCotisationAvance(cotisationOperation: ICotisationOperation): Observable<EntityResponseType> {
    return this.http
      .put<ICotisation>(this.resourceUrlPaiementCotisationAvance, cotisationOperation, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  paiementCotisationRenouvellement(cotisationOperation: ICotisationOperation): Observable<EntityResponseType> {
    return this.http
      .put<ICotisation>(this.resourceUrlPaiementCotisationRenouvellement, cotisationOperation, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(cotisation: ICotisation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(cotisation);
    return this.http
      .put<ICotisation>(`${this.resourceUrl}/${getCotisationIdentifier(cotisation) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(cotisation: ICotisation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(cotisation);
    return this.http
      .patch<ICotisation>(`${this.resourceUrl}/${getCotisationIdentifier(cotisation) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ICotisation>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ICotisation[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }
  nbreCotisationByMembre(structureId: number): Observable<EntityResponseType1> {
    return this.http.get<number>(`${this.resourceUrlNbreCotisationByMembre}/${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  getCotisationValid(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ICotisation[]>(this.resourceUrlCotValid, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  getCotisationValidActif(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ICotisation[]>(this.resourceUrlCotValidActif, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  getAllCotisationValid(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ICotisation[]>(this.resourceUrlAllCotValid, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addCotisationToCollectionIfMissing(
    cotisationCollection: ICotisation[],
    ...cotisationsToCheck: (ICotisation | null | undefined)[]
  ): ICotisation[] {
    const cotisations: ICotisation[] = cotisationsToCheck.filter(isPresent);
    if (cotisations.length > 0) {
      const cotisationCollectionIdentifiers = cotisationCollection.map(cotisationItem => getCotisationIdentifier(cotisationItem)!);
      const cotisationsToAdd = cotisations.filter(cotisationItem => {
        const cotisationIdentifier = getCotisationIdentifier(cotisationItem);
        if (cotisationIdentifier == null || cotisationCollectionIdentifiers.includes(cotisationIdentifier)) {
          return false;
        }
        cotisationCollectionIdentifiers.push(cotisationIdentifier);
        return true;
      });
      return [...cotisationsToAdd, ...cotisationCollection];
    }
    return cotisationCollection;
  }
  paiementCotisationGroupe(cotisationOperation: ICotisationOperation): Observable<EntityResponseType> {
    return this.http
      .put<ICotisation>(this.resourceUrlPaiementCotisationAvance, cotisationOperation, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }
  protected convertDateFromClient(cotisation: ICotisation): ICotisation {
    return Object.assign({}, cotisation, {
      dateDebut: cotisation.dateDebut?.isValid() ? cotisation.dateDebut.toJSON() : undefined,
      dateFin: cotisation.dateFin?.isValid() ? cotisation.dateFin.toJSON() : undefined,
      dateInsert: cotisation.dateInsert?.isValid() ? cotisation.dateInsert.toJSON() : undefined,
      dateUpdate: cotisation.dateUpdate?.isValid() ? cotisation.dateUpdate.toJSON() : undefined,
    });
  }

  protected convertDateFromClient1(cotisation: ICotisation): ICotisation {
    return Object.assign({}, cotisation, {
      //dateDebut: cotisation.dateDebut?.isValid() ? cotisation.dateDebut.toJSON() : undefined,
      //dateFin: cotisation.dateFin?.isValid() ? cotisation.dateFin.toJSON() : undefined,
      dateInsert: cotisation.dateInsert?.isValid() ? cotisation.dateInsert.toJSON() : undefined,
      dateUpdate: cotisation.dateUpdate?.isValid() ? cotisation.dateUpdate.toJSON() : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateDebut = res.body.dateDebut ? dayjs(res.body.dateDebut) : undefined;
      res.body.dateFin = res.body.dateFin ? dayjs(res.body.dateFin) : undefined;
      res.body.dateInsert = res.body.dateInsert ? dayjs(res.body.dateInsert) : undefined;
      res.body.dateUpdate = res.body.dateUpdate ? dayjs(res.body.dateUpdate) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((cotisation: ICotisation) => {
        cotisation.dateDebut = cotisation.dateDebut ? dayjs(cotisation.dateDebut) : undefined;
        cotisation.dateFin = cotisation.dateFin ? dayjs(cotisation.dateFin) : undefined;
        cotisation.dateInsert = cotisation.dateInsert ? dayjs(cotisation.dateInsert) : undefined;
        cotisation.dateUpdate = cotisation.dateUpdate ? dayjs(cotisation.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

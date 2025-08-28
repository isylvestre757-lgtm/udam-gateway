import { ICritereRechercheForfait } from './../../../shared/model/critere-recherche-forfait.model';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { DATE_FORMAT } from 'app/config/input.constants';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IForfait, getForfaitIdentifier } from '../forfait.model';
import { SERVER_API_ADMIN_URL, SERVER_API_GESTUDAM_URL } from 'app/app.constants';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IMedicament } from 'app/shared/model/medicament.model';
import { IInfosForfaitPrestation } from 'app/entities/forfait/infos-forfait-prestation.model';
import { IForfaitPrestation } from 'app/entities/forfait/forfait-prestation.model';
import { IForfaitMedicament } from 'app/entities/forfait/forfait-medicament.model';
import { IInfosForfaitMedicament } from 'app/entities/forfait/infos-forfait-medicament.model';
import { IInfosForfait } from 'app/shared/model/infos-forfait.model';
import { ICritereRecherchePrestation } from 'app/shared/model/critere-recherche-prestation.model';
import { ICritereRechercheMedicament } from 'app/shared/model/critere-recherche-medicament.model';
import { IPrestation } from '../prestation.model';

export type EntityResponseType = HttpResponse<IForfait>;
export type EntityArrayResponseType = HttpResponse<IForfait[]>;

// type EntityResponseType2 = HttpResponse<IPrestation>;
type EntityArrayResponseType2 = HttpResponse<IInfosForfaitPrestation[]>;

type EntityResponseType3 = HttpResponse<IForfaitPrestation>;
type EntityArrayResponseType3 = HttpResponse<IForfaitPrestation[]>;

export type EntityResponseType4 = HttpResponse<IForfaitMedicament>;
export type EntityArrayResponseType4 = HttpResponse<IForfaitMedicament[]>;

export type EntityArrayResponseMedicaments = HttpResponse<IInfosForfaitMedicament[]>;

export type EntityArrayResponseTypePrestation = HttpResponse<IPrestation[]>;

export type EntityArrayResponseTypeMedicament = HttpResponse<IMedicament[]>;

@Injectable({ providedIn: 'root' })
export class ForfaitService {
  public resourceUrl = SERVER_API_GESTUDAM_URL + 'api/forfait';

  public resourceUrlStucture = SERVER_API_GESTUDAM_URL + 'api/forfait/assureurs';

  public resourceUrlSuppression = SERVER_API_GESTUDAM_URL + 'api/Supforfait';

  public resourceUrl2 = SERVER_API_ADMIN_URL + 'api/prestations';
  public resourceListUrl2 = SERVER_API_ADMIN_URL + 'api/prestations/list';
  public resourceUrlPrestationsByLibelle = SERVER_API_ADMIN_URL + 'api/prestations/libelle';

  public resourceUrl3 = SERVER_API_ADMIN_URL + 'api/medicaments';
  public resourceUrlALLMed = SERVER_API_ADMIN_URL + 'api/allMedicaments';
  public resourceUrlALLPresta = SERVER_API_ADMIN_URL + 'api/prestations/list';
  public resourceListUrl3 = SERVER_API_ADMIN_URL + 'api/list_medicaments';

  public resourceUrl4 = this.applicationConfigService.getEndpointForBackendGestudam('api/forfait-medicaments');
  public resourceUrlMedicamentByForfait = this.applicationConfigService.getEndpointForBackendGestudam('api/forfait-medicaments/forfait');
  public resourceUrlPrestationByForfait = this.applicationConfigService.getEndpointForBackendGestudam('api/forfait-prestations/forfait');
  public resourceUrlMedicamentsByForfaitDetails = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/forfait-medicaments/forfait/details'
  );
  public resourceUrlPrestationsByForfaitDetails = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/forfait-prestations/forfait/details'
  );
  public resourceUrlPrestation = this.applicationConfigService.getEndpointForBackendAdmin('api/prestations/ids');
  public resourceUrlMedicament = this.applicationConfigService.getEndpointForBackendAdmin('api/medicaments/ids');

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

  create(forfait: IInfosForfait): Observable<EntityResponseType> {
    forfait.infosForfaitMedicament = [];
    const copy = this.convertDateFromClient(forfait);
    return this.http
      .post<IForfait>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(forfait: IInfosForfait): Observable<EntityResponseType> {
    forfait.infosForfaitMedicament = [];
    const copy = this.convertDateFromClient(forfait);
    return this.http
      .put<IForfait>(`${this.resourceUrl}/${getForfaitIdentifier(forfait) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  SuppressionLogic(id: number): Observable<EntityResponseType> {
    return this.http
      .put<IForfait>(`${this.resourceUrlSuppression}/${id}`, id, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(forfait: IForfait): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(forfait);
    return this.http
      .patch<IForfait>(`${this.resourceUrl}/${getForfaitIdentifier(forfait) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  queryPrestations(req?: any): Observable<EntityArrayResponseType2> {
    const options = createRequestOption(req);
    return this.http.get<IInfosForfaitPrestation[]>(this.resourceUrl2, { params: options, headers: this.header, observe: 'response' });
  }

  queryListPrestations(): Observable<EntityArrayResponseType2> {
    return this.http.get<IInfosForfaitPrestation[]>(this.resourceListUrl2, { headers: this.header, observe: 'response' });
  }

  queryPrestationsByForfait(forfaitId: number): Observable<EntityArrayResponseType3> {
    const p = new HttpParams().set('forfaitId', `${forfaitId}`);

    return this.http.get<IForfaitPrestation[]>(this.resourceUrlPrestationByForfait, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  queryMedicaments(req?: any): Observable<EntityArrayResponseMedicaments> {
    const options = createRequestOption(req);
    return this.http.get<IInfosForfaitMedicament[]>(this.resourceUrl3, { params: options, headers: this.header, observe: 'response' });
  }

  queryAllMedicaments(): Observable<EntityArrayResponseMedicaments> {
    return this.http.get<IInfosForfaitMedicament[]>(this.resourceUrlALLMed, { headers: this.header, observe: 'response' });
  }

  queryAllPrestations(): Observable<EntityArrayResponseType2> {
    return this.http.get<IInfosForfaitPrestation[]>(this.resourceUrlALLPresta, { headers: this.header, observe: 'response' });
  }

  queryMedicamentsByForfait(forfaitId: number): Observable<EntityArrayResponseType4> {
    const p = new HttpParams().set('forfaitId', `${forfaitId}`);

    return this.http.get<IForfaitMedicament[]>(this.resourceUrlMedicamentByForfait, {
      headers: this.header,
      params: p,
      observe: 'response',
    });
  }

  queryMedicamentsByForfaitDetails(req?: any): Observable<EntityArrayResponseType4> {
    const options = createRequestOption(req);

    return this.http.get<IForfaitMedicament[]>(this.resourceUrlMedicamentsByForfaitDetails, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryPrestationsByForfaitsDetails(req?: any): Observable<EntityArrayResponseType3> {
    const options = createRequestOption(req);

    return this.http.get<IForfaitPrestation[]>(this.resourceUrlPrestationsByForfaitDetails, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IForfait>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IForfait[]>(this.resourceUrlStucture, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryPrestationsByLibelle(libelle: string): Observable<EntityArrayResponseType2> {
    return this.http.get<IInfosForfaitPrestation[]>(`${this.resourceUrlPrestationsByLibelle}?libelle=${libelle}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  infosPrestations(criteres: ICritereRecherchePrestation): Observable<EntityArrayResponseTypePrestation> {
    return this.http.post<IPrestation[]>(this.resourceUrlPrestation, criteres, { headers: this.header, observe: 'response' });
  }

  infosMedicaments(criteres: ICritereRechercheMedicament): Observable<EntityArrayResponseTypeMedicament> {
    return this.http.post<IMedicament[]>(this.resourceUrlMedicament, criteres, { headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addForfaitToCollectionIfMissing(forfaitCollection: IForfait[], ...forfaitsToCheck: (IForfait | null | undefined)[]): IForfait[] {
    const forfaits: IForfait[] = forfaitsToCheck.filter(isPresent);
    if (forfaits.length > 0) {
      const forfaitCollectionIdentifiers = forfaitCollection.map(forfaitItem => getForfaitIdentifier(forfaitItem)!);
      const forfaitsToAdd = forfaits.filter(forfaitItem => {
        const forfaitIdentifier = getForfaitIdentifier(forfaitItem);
        if (forfaitIdentifier == null || forfaitCollectionIdentifiers.includes(forfaitIdentifier)) {
          return false;
        }
        forfaitCollectionIdentifiers.push(forfaitIdentifier);
        return true;
      });
      return [...forfaitsToAdd, ...forfaitCollection];
    }
    return forfaitCollection;
  }

  protected convertDateFromClient(forfait: IInfosForfait): IInfosForfait {
    return Object.assign({}, forfait, {
      dateInsert: forfait.dateInsert?.isValid() ? forfait.dateInsert.toJSON() : undefined,
      dateUpdate: forfait.dateUpdate?.isValid() ? forfait.dateUpdate.toJSON() : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateInsert = res.body.dateInsert ? dayjs(res.body.dateInsert) : undefined;
      res.body.dateUpdate = res.body.dateUpdate ? dayjs(res.body.dateUpdate) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((forfait: IForfait) => {
        forfait.dateInsert = forfait.dateInsert ? dayjs(forfait.dateInsert) : undefined;
        forfait.dateUpdate = forfait.dateUpdate ? dayjs(forfait.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

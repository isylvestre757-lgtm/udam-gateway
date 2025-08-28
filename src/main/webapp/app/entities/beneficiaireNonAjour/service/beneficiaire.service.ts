import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IBeneficiaire, getBeneficiaireIdentifier } from '../beneficiaire.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IFormatImportationParticipantAyantDroit } from 'app/shared/model/format-importation-participant-ayant-droit';
import { IResponse } from 'app/shared/model/response.model';
import { EntityResponse1Type } from 'app/entities/adhesion/service/adhesion.service';
import { IBeneficiaireCotisation } from 'app/shared/model/beneficiaireCotisation.model';
import { IModelToDownloadAJour } from 'app/shared/model/i-model-to-download-a-jour.model';
import { IStructure } from 'app/shared/model/structure.model';

export type EntityResponseType = HttpResponse<IBeneficiaire>;
export type EntityArrayResponseType = HttpResponse<IBeneficiaire[]>;
export type EntityArrayResponseType2 = HttpResponse<IBeneficiaireCotisation[]>;

@Injectable({ providedIn: 'root' })
export class BeneficiaireService {
  public resourceUrlNonAjour = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesNonAjour');
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires');
  public resourceUrlSearch = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires/select');
  public resourceUrlAdhesionImportation = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/adhesion-beneficiaires/importation'
  );

  public resourceUrlAjour = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAjour');
  public resourceUrlAjourInList = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAjour/inList');

  public resourceUrlAjourByMulticritere = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAjour/byMotCle');
  public resourceUrlAjourByMulticritereInList = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAjour/byMotCle/inList'
  );
  public resourceUrlStructureCSU = this.applicationConfigService.getEndpointForBackendAdmin('api/structures/by-code');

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

  queryBeneficiaireAjour(req: any): Observable<EntityArrayResponseType2> {
    const options = createRequestOption(req);
    return this.http.get<IBeneficiaireCotisation[]>(this.resourceUrlAjour, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  getStructureCSU(code: string): Observable<HttpResponse<IStructure>> {
    if (!code) {
      throw new Error('Code is required');
    }
    return this.http.get<IStructure>(`${this.resourceUrlStructureCSU}?code=${encodeURIComponent(code)}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryBeneficiaireAjourInList(req: any): Observable<HttpResponse<IModelToDownloadAJour[]>> {
    const options = createRequestOption(req);
    return this.http.get<IModelToDownloadAJour[]>(this.resourceUrlAjourInList, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryBeneficiaireAjourByMulticritere(req: any): Observable<EntityArrayResponseType2> {
    const options = createRequestOption(req);
    return this.http.get<IBeneficiaireCotisation[]>(this.resourceUrlAjourByMulticritere, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryBeneficiaireAjourByMulticritereInList(req: any): Observable<HttpResponse<IModelToDownloadAJour[]>> {
    const options = createRequestOption(req);
    return this.http.get<IModelToDownloadAJour[]>(this.resourceUrlAjourByMulticritereInList, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  importer(adhesion: IFormatImportationParticipantAyantDroit): Observable<EntityResponse1Type> {
    return this.http.post<IResponse>(this.resourceUrlAdhesionImportation, adhesion, { observe: 'response' });
  }

  create(beneficiaire: IBeneficiaire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(beneficiaire);
    return this.http
      .post<IBeneficiaire>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(beneficiaire: IBeneficiaire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(beneficiaire);
    return this.http
      .put<IBeneficiaire>(`${this.resourceUrl}/${getBeneficiaireIdentifier(beneficiaire) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(beneficiaire: IBeneficiaire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(beneficiaire);
    return this.http
      .patch<IBeneficiaire>(`${this.resourceUrl}/${getBeneficiaireIdentifier(beneficiaire) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IBeneficiaire>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }
  querySearch(
    structureId: number,
    cotisationId: number,
    code: string,
    prenom: string,
    nom: string,
    req?: any
  ): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(
        `${this.resourceUrlSearch}?structureId=${structureId}&cotisationId=${cotisationId}&code=${code}&prenom=${prenom}&nom=${nom}`,
        {
          headers: this.header,
          params: options,
          observe: 'response',
        }
      )
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireNonAjour(structureId: number, motCle: string, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(`${this.resourceUrlNonAjour}?structureId=${structureId}&motCle=${motCle}`, {
        headers: this.header,
        params: options,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addBeneficiaireToCollectionIfMissing(
    beneficiaireCollection: IBeneficiaire[],
    ...beneficiairesToCheck: (IBeneficiaire | null | undefined)[]
  ): IBeneficiaire[] {
    const beneficiaires: IBeneficiaire[] = beneficiairesToCheck.filter(isPresent);
    if (beneficiaires.length > 0) {
      const beneficiaireCollectionIdentifiers = beneficiaireCollection.map(
        beneficiaireItem => getBeneficiaireIdentifier(beneficiaireItem)!
      );
      const beneficiairesToAdd = beneficiaires.filter(beneficiaireItem => {
        const beneficiaireIdentifier = getBeneficiaireIdentifier(beneficiaireItem);
        if (beneficiaireIdentifier == null || beneficiaireCollectionIdentifiers.includes(beneficiaireIdentifier)) {
          return false;
        }
        beneficiaireCollectionIdentifiers.push(beneficiaireIdentifier);
        return true;
      });
      return [...beneficiairesToAdd, ...beneficiaireCollection];
    }
    return beneficiaireCollection;
  }

  protected convertDateFromClient(beneficiaire: IBeneficiaire): IBeneficiaire {
    return Object.assign({}, beneficiaire, {
      dateInsert: beneficiaire.dateInsert?.isValid() ? beneficiaire.dateInsert.toJSON() : undefined,
      dateUpdate: beneficiaire.dateUpdate?.isValid() ? beneficiaire.dateUpdate.toJSON() : undefined,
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
      res.body.forEach((beneficiaire: IBeneficiaire) => {
        beneficiaire.dateInsert = beneficiaire.dateInsert ? dayjs(beneficiaire.dateInsert) : undefined;
        beneficiaire.dateUpdate = beneficiaire.dateUpdate ? dayjs(beneficiaire.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

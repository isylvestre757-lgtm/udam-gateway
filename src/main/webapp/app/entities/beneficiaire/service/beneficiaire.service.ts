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
import { IStructure } from 'app/shared/model/structure.model';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { IBeneficiaireRejet } from 'app/shared/model/beneficiaire-rejet.model';
import { IFactureGlobaleRejet } from 'app/shared/model/facture-globale-rejet.model';

export type EntityResponseType = HttpResponse<IBeneficiaire>;

export type EntityResponseTypeStructure = HttpResponse<IStructure>;
export type EntityArrayResponseType = HttpResponse<IBeneficiaire[]>;
export type EntityArrayResponseType2 = HttpResponse<IBeneficiaireCotisation[]>;
export type EntityResponseRejetType = HttpResponse<IFactureGlobaleRejet>;

@Injectable({ providedIn: 'root' })
export class BeneficiaireService {
  // public resourceUrlUpdate = this.applicationConfigService.getEndpointForBackendGestudam('api/quitter-beneficiaires');
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires');
  public resourceUrlAdherent = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires/adherent');
  public resourceUrlStructure = this.applicationConfigService.getEndpointForBackendAdmin('api/structures');
  public resourceUrlSearch = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires/select');
  public resourceUrlSearchByAdhesion = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires/getInfoAdherent');
  public resourceUrlSearchBenef = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires/benef');
  public resourceUrlSearchBenefAdh = this.applicationConfigService.getEndpointForBackendGestudam('api/ensemblebeneficiaires');
  public resourceUrlSearchAdhAdh = this.applicationConfigService.getEndpointForBackendGestudam('api/ensembleadherents');
  public resourceUrlAdhesionImportation = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/adhesion-beneficiaires/importation'
  );

  public resourceUrlRejet = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairecollecte-rejet');
  public resourceUrlEtatBenef = this.applicationConfigService.getEndpointForBackendAdmin('api/table-valeurs/etatBenef');

  public resourceUrlBeneficiaireCotise = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires-cotise');
  public resourceUrlBeneficiaire = this.applicationConfigService.getEndpointForBackendGestudam('api/adherent/beneficaire');
  public resourceUrlBeneficiaireByAdhesionId = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiaires/getAllByAdhesion'
  );

  public resourceUrlBeneficiaireByAdhesionIdSR = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiaires/by-adhesionId'
  );
  public resourceUrlCarte = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires/carte');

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

  importer(listbeneficiaires: IFormatImportationParticipantAyantDroit[]): Observable<EntityResponse1Type> {
    return this.http.post<IResponse>(this.resourceUrlAdhesionImportation, listbeneficiaires, { observe: 'response' });
  }

  create(beneficiaire: IBeneficiaire): Observable<EntityResponseType> {
    console.log('benf####', beneficiaire);
    const copy = this.convertDateFromClient(beneficiaire);
    return this.http
      .post<IBeneficiaire>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  createAdherent(req?: any): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(req);
    return this.http
      .post<IBeneficiaire>(this.resourceUrlAdherent, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(beneficiaire: IBeneficiaire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(beneficiaire);
    return this.http
      .put<IBeneficiaire>(`${this.resourceUrl}/${getBeneficiaireIdentifier(beneficiaire) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }
  /* updateBeneficiaire(beneficiaire: IBeneficiaire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(beneficiaire);
    return this.http
      .put<IBeneficiaire>(`${this.resourceUrlUpdate}/${getBeneficiaireIdentifier(beneficiaire) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }*/

  updateAdherent(beneficiaire: IBeneficiaire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(beneficiaire);
    return this.http
      .put<IBeneficiaire>(`${this.resourceUrlAdherent}/${getBeneficiaireIdentifier(beneficiaire) as number}`, copy, { observe: 'response' })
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

  findStructure(id: number): Observable<EntityResponseTypeStructure> {
    return this.http
      .get<IStructure>(`${this.resourceUrlStructure}/${id}`, { headers: this.header, observe: 'response' })
      .pipe();
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryAllByAdhesionId(req: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlBeneficiaireByAdhesionId, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryAllByAdhesionIdSR(req: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlBeneficiaireByAdhesionIdSR, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryEtatBenef(): Observable<HttpResponse<ITableValeur[]>> {
    return this.http.get<ITableValeur[]>(this.resourceUrlEtatBenef, { headers: this.header, observe: 'response' });
  }

  /* queryEnsembleBenefAdh(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlSearchBenefAdh, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }*/

  getNbreBenefByAdhesion(structureId: number, adhesionId: number): Observable<HttpResponse<number>> {
    return this.http.get<number>(`${this.resourceUrlSearchBenefAdh}?structureId=${structureId}&adhesionId=${adhesionId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  getListeCarteBeneficiaire(structureId: number, titulaireId: number): Observable<any> {
    return this.http.get<any>(`${this.resourceUrlCarte}/${structureId}/${titulaireId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  getNbreAdhByAdhesion(structureId: number, adhesionId: number): Observable<HttpResponse<number>> {
    return this.http.get<number>(`${this.resourceUrlSearchAdhAdh}?structureId=${structureId}&adhesionId=${adhesionId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  querySearch(
    structureId: number,
    adhesionId: number,
    code: string,
    prenom: string,
    nom: string,
    numeropiece?: string,
    req?: any
  ): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(
        `${
          this.resourceUrlSearch
        }?structureId=${structureId}&adhesionId=${adhesionId}&code=${code}&prenom=${prenom}&nom=${nom}&numeroPiece=${numeropiece!}`,
        {
          headers: this.header,
          params: options,
          observe: 'response',
        }
      )
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  querySearchByAdhesion(structureId: number, adhesionId: number): Observable<EntityResponseType> {
    return this.http
      .get<IBeneficiaire>(`${this.resourceUrlSearchByAdhesion}?structureId=${structureId}&adhesionId=${adhesionId}`, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  /////////////////////////////////ndiks////////////////////////////

  getBeneficiaireCotise(req: any): Observable<EntityArrayResponseType2> {
    const options = createRequestOption(req);
    return this.http.get<IBeneficiaireCotisation[]>(this.resourceUrlBeneficiaireCotise, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  getAdherentByBeneficiaire(req: any): Observable<EntityResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IBeneficiaire>(this.resourceUrlBeneficiaire, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  ///////////////////////////////////////////////////////////////////
  querySearchBenef(structureId: number, titulaireId: number, code: string, numero: string, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(
        `${this.resourceUrlSearchBenef}?structureId=${structureId}&titulaireId=${titulaireId}&code=${code}&numero=${numero}`,
        {
          headers: this.header,
          params: options,
          observe: 'response',
        }
      )
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  createRejet(benefRejet: IBeneficiaireRejet): Observable<EntityResponseRejetType> {
    return this.http.post<IBeneficiaireRejet>(this.resourceUrlRejet, benefRejet, { headers: this.header, observe: 'response' });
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

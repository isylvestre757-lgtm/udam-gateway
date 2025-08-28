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
import { TypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { IModelToDownload } from 'app/shared/model/i-model-to-download.model';
import { IModelToDownloadAJour } from 'app/shared/model/i-model-to-download-a-jour.model';
import { IStructure, Structure } from 'app/shared/model/structure.model';

export type EntityResponseType = HttpResponse<IBeneficiaire>;
export type EntityArrayResponseType = HttpResponse<IBeneficiaire[]>;
export type EntityArrayResponseType2 = HttpResponse<IBeneficiaireCotisation[]>;

@Injectable({ providedIn: 'root' })
export class BeneficiaireService {
  public resourceUrlAjour = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAjour');
  public resourceUrlAjourInList = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAjour/inList');
  public resourceUrlAjourByType = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAjour/byType');
  public resourceUrlAjourByTypeInList = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAjour/byType/inList');
  public resourceUrlAjourByMotCle = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAjour/byMotCle');
  public resourceUrlAjourByMotCleInList = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAjour/byMotCle/inList'
  );
  public resourceUrlAjourByCommune = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAjour/byCommune');
  public resourceUrlAjourByCommuneInList = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAjour/byCommune/inList'
  );
  public resourceUrlAjourByDateDebut = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAjour/byDateDebut');
  public resourceUrlAjourByDateDebutInList = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAjour/byDateDebut/inList'
  );
  public resourceUrlAjourByDateFin = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAjour/byDateFin');
  public resourceUrlAjourByDateFinInList = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAjour/byDateFin/inList'
  );
  public resourceUrlAjourByMulticritere = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAjour/byMulticritere'
  );
  public resourceUrlAjourByMulticritereInList = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAjour/byMulticritere/inList'
  );

  public resourceUrlNonAjour = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesNonAjour');
  public resourceUrlNonAjourByType = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesNonAjour/byType');
  public resourceUrlNonAjourByCommune = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesNonAjour/byCommune');
  public resourceUrlNonAjourByMotCle = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesNonAjour/byMotCle');
  public resourceUrlNonAjourByMulticritere = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesNonAjour/byMulticritere'
  );

  public resourceUrlAEcheance = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAEcheance');
  public resourceUrlAEcheanceByType = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAEcheance/byType');
  public resourceUrlAEcheanceByCommune = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAEcheance/byCommune'
  );
  public resourceUrlAEcheanceByMotCle = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAEcheance/byMotCle');
  public resourceUrlAEcheanceByMulticritere = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAEcheance/byMulticritere'
  );

  public resourceUrlEnAttente = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesEnAttente');
  public resourceUrlEnAttenteByType = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesEnAttente/byType');
  public resourceUrlEnAttenteByCommune = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesEnAttente/byCommune'
  );
  public resourceUrlEnAttenteByMotCle = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesEnAttente/byMotCle');
  public resourceUrlEnAttenteByMulticritere = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesEnAttente/byMulticritere'
  );

  public resourceUrlRejete = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesRejete');
  public resourceUrlRejeteByType = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesRejete/byType');
  public resourceUrlRejeteByCommune = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesRejete/byCommune');
  public resourceUrlRejeteByMotCle = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesRejete/byMotCle');
  public resourceUrlRejeteByMulticritere = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesRejete/byMulticritere'
  );

  public resourceUrlListBeneficiaire = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires/getAllByStructure');
  public resourceUrlListBeneficiaireInList = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiaires/getAllByStructure/inList'
  );
  public resourceUrlBeneficiaireAllSeach = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiairesAll/search');
  public resourceUrlBeneficiaireAllSeachInList = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAll/searchInList'
  );
  public resourceUrlBeneficiaireAllSeachByType = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAll/searchByType'
  );
  public resourceUrlBeneficiaireAllSeachByTypeInList = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAll/searchByTypeInList'
  );
  public resourceUrlBeneficiaireAllSeachByCommune = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAll/searchByCommune'
  );

  public resourceUrlBeneficiaireAllSeachByTypeAssureur = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAll/searchByCommune'
  );

  public resourceUrlBeneficiaireAllSeachByCommuneInList = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAll/searchByCommuneInList'
  );

  public resourceUrlBeneficiaireAllSeachByTypeAssureurInList = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAll/searchByTypeAssureurInList'
  );

  public resourceUrlBeneficiaireAllSeachByMulticritere = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAll/searchByMulticritere'
  );
  public resourceUrlBeneficiaireAllSeachByMulticritereInList = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiairesAll/searchByMulticritereInList'
  );
  public resourceUrlCountAEcheance = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires/countAEcheance');
  public resourceUrlCountEnAttente = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires/countEnAttente');

  public resourceUrlCountRejete = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires/countRejete');

  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires');
  public resourceUrlCountTypeBenef = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiaires/nombreTypeBeneficiaire/ByLibelle'
  );
  public resourceUrlCountTypeBenefAutre = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/beneficiaires/nombreTypeBeneficiaire/Autre'
  );
  public resourceUrlSearch = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires/select');

  public resourceUrlAdhesionImportation = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/adhesion-beneficiaires/importation'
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

  importer(adhesion: IFormatImportationParticipantAyantDroit): Observable<EntityResponse1Type> {
    return this.http.post<IResponse>(this.resourceUrlAdhesionImportation, adhesion, { observe: 'response' });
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

  getNbTypeBenefByLibelle(structureId: number, categorieId: number): Observable<HttpResponse<number>> {
    return this.http.get<number>(`${this.resourceUrlCountTypeBenef}?structureId=${structureId}&categorieId=${categorieId}`, {
      observe: 'response',
    });
  }

  getNbTypeBenefByLibelleAutre(structureId: number, idBsf: number, idClassique: number): Observable<HttpResponse<number>> {
    return this.http.get<number>(
      `${this.resourceUrlCountTypeBenefAutre}?structureId=${structureId}&idBsf=${idBsf}&idClassique=${idClassique}`,
      {
        observe: 'response',
      }
    );
  }

  countAEcheance(structureId: number): Observable<HttpResponse<number>> {
    return this.http.get<number>(`${this.resourceUrlCountAEcheance}?structureId=${structureId} `, { observe: 'response' });
  }

  countEnAttente(structureId: number): Observable<HttpResponse<number>> {
    return this.http.get<number>(`${this.resourceUrlCountEnAttente}?structureId=${structureId} `, { observe: 'response' });
  }

  countRejete(structureId: number): Observable<HttpResponse<number>> {
    return this.http.get<number>(`${this.resourceUrlCountRejete}?structureId=${structureId} `, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryAllBeneficiaire(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlListBeneficiaire, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryAllBeneficiaireInList(req?: any): Observable<HttpResponse<IModelToDownload[]>> {
    const options = createRequestOption(req);
    return this.http.get<IModelToDownload[]>(this.resourceUrlListBeneficiaireInList, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryBeneficiaireRejete(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlRejete, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireRejeteByType(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlRejeteByType, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireRejeteByMotCle(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlRejeteByMotCle, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireRejeteByCommune(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlRejeteByCommune, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireRejeteByMulticritere(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlRejeteByMulticritere, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireEnAttente(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlEnAttente, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireEnAttenteByType(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlEnAttenteByType, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireEnAttenteByMotCle(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlEnAttenteByMotCle, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireEnAttenteByCommune(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlEnAttenteByCommune, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireEnAttenteByMulticritere(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlEnAttenteByMulticritere, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }
  queryBeneficiaireAEcheance(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlAEcheance, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireAEcheanceByType(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlAEcheanceByType, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireAEcheanceByMotCle(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlAEcheanceByMotCle, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireAEcheanceByCommune(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlAEcheanceByCommune, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireAEcheanceByMulticritere(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlAEcheanceByMulticritere, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireNonAjour(structureId: number, motCle: string, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(`${this.resourceUrlNonAjour}?structureId=${structureId}`, {
        headers: this.header,
        params: options,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireNonAjourByType(req: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlNonAjourByType, {
        headers: this.header,
        params: options,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireNonAjourByCommune(req: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlNonAjourByCommune, {
        headers: this.header,
        params: options,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireNonAjourByMotCle(req: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlNonAjourByMotCle, {
        headers: this.header,
        params: options,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireNonAjourByMulticritere(req: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlNonAjourByMulticritere, {
        headers: this.header,
        params: options,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireAllSearch(structureId: number, motCle: string, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(`${this.resourceUrlBeneficiaireAllSeach}?structureId=${structureId}&motcle=${motCle}`, {
        headers: this.header,
        params: options,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireAllSearchInList(structureId: number, motCle: string, req?: any): Observable<HttpResponse<IModelToDownload[]>> {
    const options = createRequestOption(req);

    return this.http.get<IModelToDownload[]>(`${this.resourceUrlBeneficiaireAllSeachInList}?structureId=${structureId}&motcle=${motCle}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryBeneficiaireAllSearchByType(structureId: number, typeBenef: string, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(`${this.resourceUrlBeneficiaireAllSeachByType}?structureId=${structureId}&typeBeneficiaire=${typeBenef}`, {
        headers: this.header,
        params: options,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireAllSearchByTypeInList(structureId: number, typeBenef: string, req?: any): Observable<HttpResponse<IModelToDownload[]>> {
    const options = createRequestOption(req);
    return this.http.get<IModelToDownload[]>(
      `${this.resourceUrlBeneficiaireAllSeachByTypeInList}?structureId=${structureId}&typeBeneficiaire=${typeBenef}`,
      {
        headers: this.header,
        params: options,
        observe: 'response',
      }
    );
  }

  queryBeneficiaireAllSearchByCommune(structureId: number, commune: string, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(`${this.resourceUrlBeneficiaireAllSeachByCommune}?structureId=${structureId}&commune=${commune}`, {
        headers: this.header,
        params: options,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  queryBeneficiaireAllSearchByCommuneInList(structureId: number, commune: string, req?: any): Observable<HttpResponse<IModelToDownload[]>> {
    const options = createRequestOption(req);
    return this.http.get<IModelToDownload[]>(
      `${this.resourceUrlBeneficiaireAllSeachByCommuneInList}?structureId=${structureId}&commune=${commune}`,
      {
        headers: this.header,
        params: options,
        observe: 'response',
      }
    );
  }
  queryBeneficiaireAllSearchByTypeAssureur(structureId: number,typeAssureurId: number,req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(`${this.resourceUrlBeneficiaireAllSeachByTypeAssureur}?structureId=${structureId}&commune=${typeAssureurId}`, {
        headers: this.header,
        params: options,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }
  queryBeneficiaireAllSearchByTypeAssureurInList(structureId: number, typeAssureurId:number, req?: any): Observable<HttpResponse<IModelToDownload[]>> {
    const options = createRequestOption(req);
    return this.http.get<IModelToDownload[]>(
      `${this.resourceUrlBeneficiaireAllSeachByTypeAssureurInList}?structureId=${structureId}&typeAssureur=${typeAssureurId}`,
      {
        headers: this.header,
        params: options,
        observe: 'response',
      }
    );
  }

  queryBeneficiaireAllSearchByMulticritere(req: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBeneficiaire[]>(this.resourceUrlBeneficiaireAllSeachByMulticritere, {
        headers: this.header,
        params: options,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryBeneficiaireAllSearchByMulticritereInList(
    structureId: number,
    motcle: string,
    type: string,
    commune: string,
    region: number,
    departement: number,
    req?: any
  ): Observable<HttpResponse<IModelToDownload[]>> {
    const options = createRequestOption(req);
    return this.http.get<IModelToDownload[]>(
      `${this.resourceUrlBeneficiaireAllSeachByMulticritereInList}?structureId=${structureId}&motCle=${motcle}&typeBeneficiaire=${type}&commune=${commune}&region=${region}&departement=${departement}`,
      { headers: this.header, observe: 'response' }
    );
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

  queryBeneficiaireAjour(req: any): Observable<EntityArrayResponseType2> {
    const options = createRequestOption(req);
    return this.http.get<IBeneficiaireCotisation[]>(this.resourceUrlAjour, {
      headers: this.header,
      params: options,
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

  queryBeneficiaireAjourByType(req: any): Observable<EntityArrayResponseType2> {
    const options = createRequestOption(req);
    return this.http.get<IBeneficiaireCotisation[]>(this.resourceUrlAjourByType, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryBeneficiaireAjourByTypeInList(req: any): Observable<HttpResponse<IModelToDownloadAJour[]>> {
    const options = createRequestOption(req);
    return this.http.get<IModelToDownloadAJour[]>(this.resourceUrlAjourByTypeInList, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryBeneficiaireAjourByMotCle(req: any): Observable<EntityArrayResponseType2> {
    const options = createRequestOption(req);
    return this.http.get<IBeneficiaireCotisation[]>(this.resourceUrlAjourByMotCle, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryBeneficiaireAjourByMotCleInList(req: any): Observable<HttpResponse<IModelToDownloadAJour[]>> {
    const options = createRequestOption(req);
    return this.http.get<IModelToDownloadAJour[]>(this.resourceUrlAjourByMotCleInList, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryBeneficiaireAjourByCommune(req: any): Observable<EntityArrayResponseType2> {
    const options = createRequestOption(req);
    return this.http.get<IBeneficiaireCotisation[]>(this.resourceUrlAjourByCommune, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryBeneficiaireAjourByCommuneInList(req: any): Observable<HttpResponse<IModelToDownloadAJour[]>> {
    const options = createRequestOption(req);
    return this.http.get<IModelToDownloadAJour[]>(this.resourceUrlAjourByCommuneInList, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryBeneficiaireAjourByDateDebut(req: any): Observable<EntityArrayResponseType2> {
    const options = createRequestOption(req);
    return this.http.get<IBeneficiaireCotisation[]>(this.resourceUrlAjourByDateDebut, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryBeneficiaireAjourByDateDebutInList(req: any): Observable<HttpResponse<IModelToDownloadAJour[]>> {
    const options = createRequestOption(req);
    return this.http.get<IModelToDownloadAJour[]>(this.resourceUrlAjourByDateDebutInList, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryBeneficiaireAjourByDateFin(req: any): Observable<EntityArrayResponseType2> {
    const options = createRequestOption(req);
    return this.http.get<IBeneficiaireCotisation[]>(this.resourceUrlAjourByDateFin, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryBeneficiaireAjourByDateFinInList(req: any): Observable<HttpResponse<IModelToDownloadAJour[]>> {
    const options = createRequestOption(req);
    return this.http.get<IModelToDownloadAJour[]>(this.resourceUrlAjourByDateFinInList, {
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

  countBeneficiaire(structureId: number): Observable<EntityArrayResponseType> {
    return this.http
      .get<IBeneficiaire[]>(`${this.resourceUrl}/count?structureId=${structureId}`, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  countBeneficiaireNonAJour(structureId: number): Observable<EntityArrayResponseType> {
    return this.http
      .get<IBeneficiaire[]>(`${this.resourceUrl}/countNonAjour?structureId=${structureId}`, {
        headers: this.header,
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

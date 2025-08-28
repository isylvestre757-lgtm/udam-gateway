import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';
import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { Adhesion, IAdhesion, getAdhesionIdentifier } from '../adhesion.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IFormatImportationParticipantAyantDroit } from 'app/shared/model/format-importation-participant-ayant-droit';
import { IResponse } from 'app/shared/model/response.model';
import { IAdhesionOperation } from 'app/shared/model/adhesion-operation.model';
import { SERVER_API_GESTUDAM_URL } from 'app/app.constants';
import { util } from 'prettier';
import { IAdhesionCotisation } from 'app/shared/model/adhesionCotisation.model';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import { IAdhesionToImport } from 'app/shared/model/adhesion-import';
export type EntityResponseType = HttpResponse<IAdhesion>;
export type EntityArrayResponseType = HttpResponse<IAdhesion[]>;
export type EntityArrayResponseType2 = HttpResponse<IAdhesionCotisation[]>;

export type EntityResponse1Type = HttpResponse<IResponse>;
type EntityResponseType1 = HttpResponse<number>;

@Injectable({ providedIn: 'root' })
export class AdhesionService {
  public resourceUrl = SERVER_API_GESTUDAM_URL + 'api/adhesions';

  public resourceUrlDGAIS = `${this.resourceUrl}/fromdgais`;

  public resourceUrlSearch = this.applicationConfigService.getEndpointForBackendGestudam('api/adhesions/search');

  public resourceUrlSearchByRegion = this.applicationConfigService.getEndpointForBackendGestudam('api/adhesions/search/by-region');

  public resourceUrlAdhesionAndBeneficiaire = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/adhesion-beneficiaires/importationAllInOne'
  );

  public resourceUrlGroupe = this.applicationConfigService.getEndpointForBackendGestudam('api/adhesions-groupes');
  public resourceUrlGroupeByStructureId = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/adhesions-groupes/byStructureId'
  );
  public resourceUrlVillage = this.applicationConfigService.getEndpointForBackendGestudam('api/adhesions-villages');
  public resourceUrlFamille = this.applicationConfigService.getEndpointForBackendGestudam('api/adhesions-familles');
  public resourceUrlFamilleByStructureId = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/adhesions-familles/byStructureId'
  );

  public resourceUrlRecherche = this.applicationConfigService.getEndpointForBackendGestudam('api/adhesion/search');
  public resourceUrlchangementStatut = this.applicationConfigService.getEndpointForBackendGestudam('api/adhesion-ChangementStatut');
  public resourceUrlModelFichierExcelImportation = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/adhesion-beneficiaires/model'
  );
  public resourceUrlAdhesionImportation = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/adhesion-beneficiaires/importation'
  );

  public resourceUrlAdhesionList = this.applicationConfigService.getEndpointForBackendGestudam('api/adhesion/list');

  public resourceUrlAdhesionListMembre = this.applicationConfigService.getEndpointForBackendGestudam('api/adhesion/listmembre');

  public resourceUrlPaiementFraisAdhesion = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/adhesions/paiement-frais-adhesion'
  );

  public resourceUrlMontantCotisation = this.applicationConfigService.getEndpointForBackendGestudam('api/adhesions/montant-cotisation');

  public resourceUrlRegion = this.applicationConfigService.getEndpointForBackendGestudam('api/adhesions/by-region');

  // public resourceUrlAdhesionCotise = this.applicationConfigService.getEndpointForBackendGestudam('api/adhesions-cotise');

  //constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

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

  importer(adhesion: IFormatImportationParticipantAyantDroit): Observable<EntityResponse1Type> {
    return this.http.post<IResponse>(this.resourceUrlAdhesionImportation, adhesion, { observe: 'response' });
  }

  create(adhesion: IAdhesion): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(adhesion);
    return this.http
      .post<IAdhesion>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  fetchFromDGAS(): Observable<HttpResponse<any>> {
    return this.http.post<any>(this.resourceUrlDGAIS, {}, { headers: this.header, observe: 'response' });
  }

  createAllAdhesionAndBeneficiaireInOne(adhesion: IAdhesionToImport[]): Observable<EntityResponseType> {
    //console.log('JE SUIS LAAAA', adhesion);
    //const options = createRequestOption({ adhesion: adhesionB });
    //const url = `${this.resourceUrlAdhesionAndBeneficiaire}?adhesion=${adhesionB}`;

    return this.http.post<IAdhesion>(this.resourceUrlAdhesionAndBeneficiaire, adhesion, {
      headers: this.header,
      observe: 'response',
    });
  }

  update(adhesion: IAdhesion): Observable<EntityResponseType> {
    // console.log('dans le update', adhesion);
    const copy = this.convertDateFromClient(adhesion);
    return this.http
      .put<IAdhesion>(`${this.resourceUrl}/${getAdhesionIdentifier(adhesion) as number}`, copy, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(adhesion: IAdhesion): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(adhesion);
    return this.http
      .patch<IAdhesion>(`${this.resourceUrl}/${getAdhesionIdentifier(adhesion) as number}`, copy, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IAdhesion>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  montantCotisation(groupeId: number): Observable<EntityResponseType1> {
    return this.http.get<number>(`${this.resourceUrlMontantCotisation}/${groupeId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  nbreAdesionFamile(structureId: number): Observable<EntityResponseType1> {
    return this.http.get<number>(`${this.resourceUrl}/famille?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }
  nbreAdesionGroupe(structureId: number): Observable<EntityResponseType1> {
    return this.http.get<number>(`${this.resourceUrl}/groupe?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }
  nbreAdesionVillage(structureId: number): Observable<EntityResponseType1> {
    return this.http.get<number>(`${this.resourceUrl}/village?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }
  /* getAdhesionCotise(req: any): Observable<EntityArrayResponseType2> {
    const options = createRequestOption(req);
    return this.http.get<IAdhesionCotisation[]>(this.resourceUrlAdhesionCotise, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }*/

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IAdhesion[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  getByRegion(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IAdhesion[]>(this.resourceUrlRegion, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  querySearch(structureId: number, denomination: string, dateAdhesion: string, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IAdhesion[]>(`${this.resourceUrlSearch}?structureId=${structureId}&denomination=${denomination}&dateAdhesion=${dateAdhesion}`, {
        headers: this.header,
        params: options,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  querySearchByRegion(
    structureId: number,
    denomination: string,
    dateAdhesion: string,
    regionId: number,
    req?: any
  ): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IAdhesion[]>(
        `${this.resourceUrlSearchByRegion}?structureId=${structureId}&denomination=${denomination}&dateAdhesion=${dateAdhesion}&regionId=${regionId}`,
        {
          headers: this.header,
          params: options,
          observe: 'response',
        }
      )
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryFamille(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IAdhesion[]>(this.resourceUrlFamille, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryFamilleBuStructId(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IAdhesion[]>(this.resourceUrlFamilleByStructureId, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  /*  querySearch(structureId: number, motCles: string, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IAdhesion[]>(`${this.resourceUrlSearch}?structureId=${structureId}&motCles=${motCles}`, {
        headers: this.header,
        params: options,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }*/

  queryVillage(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IAdhesion[]>(this.resourceUrlVillage, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }
  queryGroupe(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IAdhesion[]>(this.resourceUrlGroupe, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryGroupeByStructId(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IAdhesion[]>(this.resourceUrlGroupeByStructureId, { headers: this.header, params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  paiementFraisAdhesionGroupe(adhesionOperation: IAdhesionOperation): Observable<EntityResponseType> {
    return this.http
      .put<IAdhesion>(this.resourceUrlPaiementFraisAdhesion, adhesionOperation, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  queryList(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IAdhesion[]>(this.resourceUrlAdhesionList, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }
  queryListMembre(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IAdhesion[]>(this.resourceUrlAdhesionListMembre, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  queryRecherche(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IAdhesion[]>(this.resourceUrlRecherche, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }
  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }
  changementStatut(adhesion: IAdhesion): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(adhesion);
    return this.http
      .put<IAdhesion>(`${this.resourceUrlchangementStatut}/${getAdhesionIdentifier(adhesion) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }
  addAdhesionToCollectionIfMissing(adhesionCollection: IAdhesion[], ...adhesionsToCheck: (IAdhesion | null | undefined)[]): IAdhesion[] {
    const adhesions: IAdhesion[] = adhesionsToCheck.filter(isPresent);
    if (adhesions.length > 0) {
      const adhesionCollectionIdentifiers = adhesionCollection.map(adhesionItem => getAdhesionIdentifier(adhesionItem)!);
      const adhesionsToAdd = adhesions.filter(adhesionItem => {
        const adhesionIdentifier = getAdhesionIdentifier(adhesionItem);
        if (adhesionIdentifier == null || adhesionCollectionIdentifiers.includes(adhesionIdentifier)) {
          return false;
        }
        adhesionCollectionIdentifiers.push(adhesionIdentifier);
        return true;
      });
      return [...adhesionsToAdd, ...adhesionCollection];
    }
    return adhesionCollection;
  }

  protected convertDateFromClient(adhesion: IAdhesion): IAdhesion {
    return Object.assign({}, adhesion, {
      //  dateAdhesion: adhesion.dateAdhesion?.isValid() ? adhesion.dateAdhesion.toJSON() : undefined,
      dateInsert: adhesion.dateInsert?.isValid() ? adhesion.dateInsert.toJSON() : undefined,
      dateUpdate: adhesion.dateUpdate?.isValid() ? adhesion.dateUpdate.toJSON() : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      // res.body.dateAdhesion = res.body.dateAdhesion ? dayjs(res.body.dateAdhesion) : undefined;
      res.body.dateInsert = res.body.dateInsert ? dayjs(res.body.dateInsert) : undefined;
      res.body.dateUpdate = res.body.dateUpdate ? dayjs(res.body.dateUpdate) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((adhesion: IAdhesion) => {
        adhesion.dateInsert = adhesion.dateInsert ? dayjs(adhesion.dateInsert) : undefined;
        adhesion.dateUpdate = adhesion.dateUpdate ? dayjs(adhesion.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

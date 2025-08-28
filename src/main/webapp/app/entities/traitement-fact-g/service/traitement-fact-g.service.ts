import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { getFactGIdentifier } from '../../../shared/model/facture-globale.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import dayjs from 'dayjs';
import { map } from 'rxjs/operators';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import { IFactureIndividuel } from '../../../shared/model/facture-individuel.model';
import { DATE_FORMAT } from 'app/config/input.constants';
import { IFactureGlobaleRejet } from 'app/shared/model/facture-globale-rejet.model';
import { ITraitementFacture } from 'app/shared/model/traitement-facture.model';
export type EntityResponseType = HttpResponse<IFactureGlobale>;
export type EntityResponseRejetType = HttpResponse<IFactureGlobaleRejet>;
export type EntityArrayResponseType = HttpResponse<IFactureGlobale[]>;
export type EntityResponseBeneficiaireType = HttpResponse<IBeneficiaire>;
type EntityArrayResponseIndivType = HttpResponse<IFactureIndividuel[]>;

@Injectable({ providedIn: 'root' })
export class TraitementFactGService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales');
  public resourceUrltraitement = this.applicationConfigService.getEndpointForBackendSitfac('api/traitement-factures');

  public resourceUrlRejet = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globale-rejetUdams');
  public resourceUrlUdam = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globales/udam');
  public resourceUrlFactureIndivsByFactureGlobale = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-individuels/udam/facture-globale'
  );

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

  /*   create(traitementFactG: IFactureGlobale): Observable<EntityResponseType> {
    return this.http.post<IFactureGlobale>(this.resourceUrl, traitementFactG, { headers: this.header, observe: 'response' });
  } */

  create(traitementFacture: ITraitementFacture): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(traitementFacture);
    return this.http
      .post<ITraitementFacture>(this.resourceUrltraitement, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  createRejet(factGRejet: IFactureGlobaleRejet): Observable<EntityResponseRejetType> {
    return this.http.post<IFactureGlobaleRejet>(this.resourceUrlRejet, factGRejet, { headers: this.header, observe: 'response' });
  }

  update(traitementFactG: IFactureGlobale): Observable<EntityResponseType> {
    return this.http.put<IFactureGlobale>(`${this.resourceUrl}/${getFactGIdentifier(traitementFactG) as number}`, traitementFactG, {
      observe: 'response',
    });
  }

  partialUpdate(traitementFactG: IFactureGlobale): Observable<EntityResponseType> {
    return this.http.patch<IFactureGlobale>(`${this.resourceUrl}/${getFactGIdentifier(traitementFactG) as number}`, traitementFactG, {
      observe: 'response',
    });
  }

  traitement(factureGlobale: IFactureGlobale): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(factureGlobale);
    return this.http
      .put<IFactureGlobale>(this.resourceUrl + '/traitement', copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IFactureGlobale>(`${this.resourceUrlUdam}/${id}`, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }
  getFactureIndivsByFactureGlobale(req?: any): Observable<EntityArrayResponseIndivType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureIndividuel[]>(`${this.resourceUrlFactureIndivsByFactureGlobale}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  findBen(id: number): Observable<EntityResponseBeneficiaireType> {
    return this.http
      .get<IFactureGlobale>(`${this.resourceUrlBeneficiaire}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IFactureGlobale[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTraitementFactGToCollectionIfMissing(
    traitementFactGCollection: IFactureGlobale[],
    ...traitementFactGSToCheck: (IFactureGlobale | null | undefined)[]
  ): IFactureGlobale[] {
    const traitementFactGS: IFactureGlobale[] = traitementFactGSToCheck.filter(isPresent);
    if (traitementFactGS.length > 0) {
      const traitementFactGCollectionIdentifiers = traitementFactGCollection.map(
        traitementFactGItem => getFactGIdentifier(traitementFactGItem)!
      );
      const traitementFactGSToAdd = traitementFactGS.filter(traitementFactGItem => {
        const traitementFactGIdentifier = getFactGIdentifier(traitementFactGItem);
        if (traitementFactGIdentifier == null || traitementFactGCollectionIdentifiers.includes(traitementFactGIdentifier)) {
          return false;
        }
        traitementFactGCollectionIdentifiers.push(traitementFactGIdentifier);
        return true;
      });
      return [...traitementFactGSToAdd, ...traitementFactGCollection];
    }
    return traitementFactGCollection;
  }

  protected convertDateFromClient(factureGlobale: IFactureGlobale): IFactureGlobale {
    return Object.assign({}, factureGlobale, {
      //  dateAdhesion: adhesion.dateAdhesion?.isValid() ? adhesion.dateAdhesion.toJSON() : undefined,
      dateDebut: factureGlobale.dateDebut?.isValid() ? factureGlobale.dateDebut.toJSON() : undefined,
      dateFin: factureGlobale.dateFin?.isValid() ? factureGlobale.dateFin.toJSON() : undefined,
    });
  }

  /* protected convertDateFromClient(factureGlobale: IFactureGlobale): IFactureGlobale {
    const copy: IFactureGlobale = Object.assign({}, factureGlobale, {
        dateDebut:
            factureGlobale.dateDebut !== null && factureGlobale.dateDebut.isValid()
                ? factureGlobale.dateDebut.format(DATE_FORMAT)
                : null,
        dateFin: factureGlobale.dateFin !== null && factureGlobale.dateFin.isValid() ? factureGlobale.dateFin.format(DATE_FORMAT) : null,
        insertDate:
            factureGlobale.insertDate !== null && factureGlobale.insertDate.isValid() ? factureGlobale.insertDate.toJSON() : null,
        updateDate:
            factureGlobale.updateDate !== null && factureGlobale.updateDate.isValid() ? factureGlobale.updateDate.toJSON() : null,
        dateEmission:
            factureGlobale.dateEmission !== null && factureGlobale.dateEmission.isValid() ? factureGlobale.dateEmission.toJSON() : null,
        dateReception:
            factureGlobale.dateReception !== null && factureGlobale.dateReception.isValid()
                ? factureGlobale.dateReception.toJSON()
                : null
    });
    return copy;
}*/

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

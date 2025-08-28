import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_SITFAC_URL } from 'app/app.constants';

import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';
import { ITraitementFacture } from 'app/shared/model/traitement-facture.model';
import { createRequestOption } from 'app/core/request/request-util';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';

type EntityResponseType = HttpResponse<IFactureIndividuel>;
type EntityArrayResponseType = HttpResponse<IFactureIndividuel[]>;

@Injectable({ providedIn: 'root' })
export class FactureIndividuelService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-individuels');
  public resourceUrlFactureIndivsByFactureGlobale = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-individuels/facture-globale'
  );
  public resourceUrlTraitementsByFactureIndividuel = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/traitement-factures/facture-individuelUdam'
  );
  private header: HttpHeaders;
  constructor(
    private localStorageService: LocalStorageService,
    private sessionStorageService: SessionStorageService,
    private authServerProvider: AuthServerProvider,
    private applicationConfigService: ApplicationConfigService,
    protected http: HttpClient
  ) {
    this.header = new HttpHeaders();
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(factureIndividuel: IFactureIndividuel): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(factureIndividuel);
    return this.http
      .post<IFactureIndividuel>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(factureIndividuel: IFactureIndividuel): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(factureIndividuel);
    return this.http
      .put<IFactureIndividuel>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IFactureIndividuel>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IFactureIndividuel[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  queryFacturesIndivByFactureGlobale(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IFactureIndividuel[]>(this.resourceUrl + '/facture-globale', {
        params: options,
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  getFactureIndivsByFactureGlobale(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);

    return this.http.get<IFactureIndividuel[]>(`${this.resourceUrlFactureIndivsByFactureGlobale}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  getTraitementsByFactureIndividuel(factureIndividuelId: number): Observable<EntityArrayResponseType> {
    //const options = createRequestOption(req);
    return this.http.get<ITraitementFacture[]>(
      `${this.resourceUrlTraitementsByFactureIndividuel}?factureIndividuelId=${factureIndividuelId}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  protected convertDateFromClient(factureIndividuel: IFactureIndividuel): IFactureIndividuel {
    const copy: IFactureIndividuel = Object.assign({}, factureIndividuel, {
      insertDate: factureIndividuel.insertDate.isValid() ? factureIndividuel.insertDate.toJSON() : undefined,

      updateDate: factureIndividuel.updateDate.isValid() ? factureIndividuel.updateDate.toJSON() : undefined,
      dateEmission: factureIndividuel.dateEmission.isValid() ? factureIndividuel.dateEmission.toJSON() : undefined,
      dateReception: factureIndividuel.dateReception.isValid() ? factureIndividuel.dateReception.toJSON() : undefined,
    });
    return copy;
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.insertDate = res.body.insertDate != null ? moment(res.body.insertDate) : null;
      res.body.updateDate = res.body.updateDate != null ? moment(res.body.updateDate) : null;
      res.body.dateEmission = res.body.dateEmission != null ? moment(res.body.dateEmission) : null;
      res.body.dateReception = res.body.dateReception != null ? moment(res.body.dateReception) : null;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((factureIndividuel: IFactureIndividuel) => {
        factureIndividuel.insertDate = factureIndividuel.insertDate != null ? moment(factureIndividuel.insertDate) : null;
        factureIndividuel.updateDate = factureIndividuel.updateDate != null ? moment(factureIndividuel.updateDate) : null;
        factureIndividuel.dateEmission = factureIndividuel.dateEmission != null ? moment(factureIndividuel.dateEmission) : null;
        factureIndividuel.dateReception = factureIndividuel.dateReception != null ? moment(factureIndividuel.dateReception) : null;
      });
    }
    return res;
  }
}

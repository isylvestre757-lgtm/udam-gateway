import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IFactureGlobaleRejet } from 'app/shared/model/facture-globale-rejet.model';
import { map } from 'rxjs/operators';
import { createRequestOption } from '../../core/request/request-util';
import * as dayjs from 'dayjs';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { AuthServerProvider } from '../../core/auth/auth-jwt.service';

type EntityResponseType = HttpResponse<IFactureGlobaleRejet>;
type EntityArrayResponseType = HttpResponse<IFactureGlobaleRejet[]>;

@Injectable({
  providedIn: 'root',
})
export class FactureGlobaleRejetService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globale-rejets');
  public resourceUrlFactureGlobale = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-globale-rejets/factureGlobale');
  private header: HttpHeaders;

  constructor(
    private authServerProvider: AuthServerProvider,
    private applicationConfigService: ApplicationConfigService,
    protected http: HttpClient
  ) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(factureGlobaleRejet: IFactureGlobaleRejet): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(factureGlobaleRejet);
    return this.http
      .post<IFactureGlobaleRejet>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(factureGlobaleRejet: IFactureGlobaleRejet): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(factureGlobaleRejet);
    return this.http
      .put<IFactureGlobaleRejet>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IFactureGlobaleRejet>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  findByFactureGlobale(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IFactureGlobaleRejet>(`${this.resourceUrlFactureGlobale}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IFactureGlobaleRejet[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  protected convertDateFromClient(factureGlobaleRejet: IFactureGlobaleRejet): IFactureGlobaleRejet {
    return Object.assign({}, factureGlobaleRejet, {
      dateRejet: factureGlobaleRejet.dateRejet?.isValid() ? factureGlobaleRejet.dateRejet.toJSON() : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateRejet = res.body.dateRejet ? dayjs(res.body.dateRejet) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((factureGlobaleRejet: IFactureGlobaleRejet) => {
        factureGlobaleRejet.dateRejet = factureGlobaleRejet.dateRejet != null ? dayjs(factureGlobaleRejet.dateRejet) : null;
      });
    }
    return res;
  }
}

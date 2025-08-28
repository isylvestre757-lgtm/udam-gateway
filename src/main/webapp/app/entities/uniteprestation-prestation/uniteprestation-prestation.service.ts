import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';

import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IUniteprestationPrestation } from 'app/shared/model/uniteprestation-prestation.model';
import { Prestation } from '../forfait/prestation.model';

type EntityResponseType = HttpResponse<IUniteprestationPrestation>;
type EntityArrayResponseType = HttpResponse<IUniteprestationPrestation[]>;

@Injectable({ providedIn: 'root' })
export class UniteprestationPrestationService {
  public resourceUrl = SERVER_API_URL + 'api/uniteprestation-prestations';

  public resourceUrlPrestationsByUnitePrestation = SERVER_API_ADMIN_URL + 'api/uniteprestation-prestations/uniteprestationConv';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  /*queryPrestationsByUnitePrestation(uniteprestationId: number, idPrestations: string): Observable<EntityArrayResponseType> {
        return this.http.get<any[]>(
            `${this.resourceUrlPrestationsByUnitePrestation}?uniteprestationId=${uniteprestationId}&idPrestations=${idPrestations}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }*/

  queryPrestationsByUnite(uniteprestationId: number): Observable<HttpResponse<Prestation[]>> {
    return this.http.get<Prestation[]>(`${this.resourceUrlPrestationsByUnitePrestation}?uniteprestationId=${uniteprestationId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  create(uniteprestationPrestation: IUniteprestationPrestation): Observable<EntityResponseType> {
    return this.http.post<IUniteprestationPrestation>(this.resourceUrl, uniteprestationPrestation, { observe: 'response' });
  }

  update(uniteprestationPrestation: IUniteprestationPrestation): Observable<EntityResponseType> {
    return this.http.put<IUniteprestationPrestation>(this.resourceUrl, uniteprestationPrestation, { observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IUniteprestationPrestation>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  /* query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IUniteprestationPrestation[]>(this.resourceUrl, { params: options, observe: 'response' });
    }*/

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<ITableValeur>;
type EntityArrayResponseType = HttpResponse<ITableValeur[]>;

@Injectable({ providedIn: 'root' })
export class TableValeurService {
  public resourceUrl = SERVER_API_ADMIN_URL + 'api/table-valeurs';

  public resourceUrl1 = SERVER_API_ADMIN_URL + 'api/table-valeurs/type-table-valeurs-adhesions';
  public resourceUrlTypeRessource = SERVER_API_ADMIN_URL + 'api/table-valeurs/type-ressource';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(tableValeur: ITableValeur): Observable<EntityResponseType> {
    return this.http.post<ITableValeur>(this.resourceUrl, tableValeur, { headers: this.header, observe: 'response' });
  }

  update(tableValeur: ITableValeur): Observable<EntityResponseType> {
    return this.http.put<ITableValeur>(this.resourceUrl, tableValeur, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ITableValeur>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITableValeur[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }
  findPays(): Observable<EntityArrayResponseType> {
    return this.http.get<ITableValeur[]>(`${this.resourceUrl}/pays`, { headers: this.header, observe: 'response' });
  }
  findCategorieMutuelle(): Observable<EntityArrayResponseType> {
    return this.http.get<ITableValeur[]>(`${this.resourceUrl}/type-table-valeurs`, { headers: this.header, observe: 'response' });
  }
  findCategorieAdhesion(): Observable<EntityArrayResponseType> {
    return this.http.get<ITableValeur[]>(`${this.resourceUrl}`, { headers: this.header, observe: 'response' });
  }

  findTypeOrganisation(): Observable<EntityArrayResponseType> {
    return this.http.get<ITableValeur[]>(`${this.resourceUrl}/type-organisation`, { headers: this.header, observe: 'response' });
  }

  findTypePrestataire(): Observable<EntityArrayResponseType> {
    return this.http.get<ITableValeur[]>(`${this.resourceUrl}/type-prestataire`, { headers: this.header, observe: 'response' });
  }

  findChampIntervention(): Observable<EntityArrayResponseType> {
    return this.http.get<ITableValeur[]>(`${this.resourceUrl}/champ-intervention`, { headers: this.header, observe: 'response' });
  }

  findTypeRessource(): Observable<EntityArrayResponseType> {
    return this.http.get<ITableValeur[]>(`${this.resourceUrlTypeRessource}`, { headers: this.header, observe: 'response' });
  }

  findLongueurMDP(): Observable<EntityArrayResponseType> {
    return this.http.get<ITableValeur[]>(`${this.resourceUrl}/longueur-password`, { headers: this.header, observe: 'response' });
  }
}

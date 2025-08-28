import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { ITypeCompte } from './model/type-compte.model';
import { createRequestOption } from 'app/core/request/request-util';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { ApplicationConfigService } from 'app/core/config/application-config.service';

type EntityResponseType = HttpResponse<ITypeCompte>;
type EntityArrayResponseType = HttpResponse<ITypeCompte[]>;

@Injectable({ providedIn: 'root' })
export class TypeCompteService {
  public resourceUrl = `${SERVER_API_FINANCE_URL}api/type-comptes`;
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

  // constructor(protected http: HttpClient) {}
  /* constructor(private $localStorage: LocalStorageService, private $sessionStorage: SessionStorageService, protected http: HttpClient) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }
  getToken() {
    return this.$localStorage.retrieve('authenticationToken') || this.$sessionStorage.retrieve('authenticationToken');
  } */

  create(typeCompte: ITypeCompte): Observable<EntityResponseType> {
    return this.http.post<ITypeCompte>(this.resourceUrl, typeCompte, { headers: this.header, observe: 'response' });
  }

  update(typeCompte: ITypeCompte): Observable<EntityResponseType> {
    return this.http.put<ITypeCompte>(this.resourceUrl, typeCompte, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ITypeCompte>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypeCompte[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }
}

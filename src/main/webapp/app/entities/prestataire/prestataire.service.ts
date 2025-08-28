import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { ApplicationConfigService } from '../../core/config/application-config.service';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<IPrestataire>;
type EntityArrayResponseType = HttpResponse<IPrestataire[]>;

@Injectable({ providedIn: 'root' })
export class PrestataireService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendAdmin('api/prestataires');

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

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IPrestataire>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IPrestataire[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  findByStructure(idStructure: number): Observable<EntityResponseType> {
    return this.http.get<IPrestataire>(`${this.resourceUrl}/structure/${idStructure}`, { headers: this.header, observe: 'response' });
  }
}

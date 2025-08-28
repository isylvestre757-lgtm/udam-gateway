import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { Pagination } from 'app/core/request/request.model';
import { IUser } from '../user-management.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IUserInfos } from 'app/shared/model/userInfos';
import { SERVER_API_ADMIN_URL, SERVER_API_URL } from 'app/app.constants';

@Injectable({ providedIn: 'root' })
export class UserManagementService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/admin/users');
  public resourceUrlAuthorities = SERVER_API_URL + 'api/authorities';
  public resourceAdminUrl = SERVER_API_ADMIN_URL + 'api/affectations';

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

  create(user: IUser): Observable<IUser> {
    return this.http.post<IUser>(this.resourceUrl, user);
  }

  update(user: IUser): Observable<IUser> {
    return this.http.put<IUser>(this.resourceUrl, user);
  }

  find(login: string): Observable<IUser> {
    return this.http.get<IUser>(`${this.resourceUrl}/${login}`);
  }

  query(req?: Pagination): Observable<HttpResponse<IUser[]>> {
    const options = createRequestOption(req);
    return this.http.get<IUser[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(login: string): Observable<{}> {
    return this.http.delete(`${this.resourceUrl}/${login}`);
  }

  authorities(): Observable<string[]> {
    return this.http.get<string[]>(this.applicationConfigService.getEndpointFor('api/authorities'));
  }

  getInfosByUserId(userId: number): Observable<HttpResponse<IUserInfos>> {
    return this.http.get<IUserInfos>(`${this.resourceAdminUrl}/user/${userId}`, { headers: this.header, observe: 'response' });
  }

  getUserByLogin(login: string): Observable<HttpResponse<IUser>> {
    return this.http.get<IUser>(`${this.resourceUrl}/${login}`, { observe: 'response' });
  }

  findMe(login: string): Observable<HttpResponse<IUser>> {
    return this.http.get<IUser>(`${this.resourceUrl}/${login}`, { observe: 'response' });
  }
}

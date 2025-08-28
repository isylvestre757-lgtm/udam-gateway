import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { isPresent } from 'app/core/util/operators';
import { Pagination } from 'app/core/request/request.model';
import { IUser, getUserIdentifier } from './user.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { SERVER_API_ADMIN_URL, SERVER_API_URL } from 'app/app.constants';
import { IUserInfos } from 'app/shared/model/userInfos';

@Injectable({ providedIn: 'root' })
export class UserService {
  // public resourceUrl = this.applicationConfigService.getEndpointFor('api/admin/users');
  public resourceUrl = SERVER_API_URL + 'api/admin/users';
  public resourceUrlAuthorities = SERVER_API_URL + 'api/authorities';
  public resourceAdminUrl = SERVER_API_ADMIN_URL + 'api/affectations';

  // constructor(private http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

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

  query(req?: Pagination): Observable<HttpResponse<IUser[]>> {
    const options = createRequestOption(req);
    return this.http.get<IUser[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  addUserToCollectionIfMissing(userCollection: IUser[], ...usersToCheck: (IUser | null | undefined)[]): IUser[] {
    const users: IUser[] = usersToCheck.filter(isPresent);
    if (users.length > 0) {
      const userCollectionIdentifiers = userCollection.map(userItem => getUserIdentifier(userItem)!);
      const usersToAdd = users.filter(userItem => {
        const userIdentifier = getUserIdentifier(userItem);
        if (userIdentifier == null || userCollectionIdentifiers.includes(userIdentifier)) {
          return false;
        }
        userCollectionIdentifiers.push(userIdentifier);
        return true;
      });
      return [...usersToAdd, ...userCollection];
    }
    return userCollection;
  }

  find(login: string): Observable<HttpResponse<IUser>> {
    return this.http.get<IUser>(`${this.resourceUrl}/${login}`, { headers: this.header, observe: 'response' });
  }

  create(user: IUser): Observable<HttpResponse<IUser>> {
    return this.http.post<IUser>(this.resourceUrl, user, { observe: 'response' });
  }

  update(user: IUser): Observable<HttpResponse<IUser>> {
    return this.http.put<IUser>(this.resourceUrl, user, { observe: 'response' });
  }

  delete(login: string): Observable<HttpResponse<any>> {
    return this.http.delete(`${this.resourceUrl}/${login}`, { observe: 'response' });
  }

  authorities(): Observable<string[]> {
    return this.http.get<string[]>(SERVER_API_URL + 'api/authorities');
  }

  /* authorities2(req?: any): Observable<HttpResponse<string[]>> {
      const options = createRequestOption(req);
      return this.http.get<string[]>(this.resourceUrlAuthorities, { params: options, headers: this.header,  observe: 'response' });
  } */

  getInfosByUserId(userId: number): Observable<HttpResponse<IUserInfos>> {
    return this.http.get<IUserInfos>(`${this.resourceAdminUrl}/user/${userId}`, { headers: this.header, observe: 'response' });
  }

  getUserByLogin(login: string): Observable<HttpResponse<IUser>> {
    return this.http.get<IUser>(`${this.resourceUrl}/${login}`, { observe: 'response' });
  }
}

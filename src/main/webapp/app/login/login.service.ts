import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { Account } from 'app/core/auth/account.model';
import { AccountService } from 'app/core/auth/account.service';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { Login } from './login.model';
import { IMenuDto } from 'app/shared/model/menuDto';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { IUser } from 'app/admin/user-management/user-management.model';
import { UserService } from 'app/entities/user/user.service';
import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { Router } from '@angular/router';

type EntityArrayResponseType = HttpResponse<IMenuDto[]>;

@Injectable({ providedIn: 'root' })
export class LoginService {
  menus: any;
  prenom: any;
  nom: any;
  role: string[] | undefined;
  profil: any;
  pageRedirect: any;

  // resourceMenuUrl = SERVER_API_ADMIN_URL + 'api/menu/user';
  resourceMenuUrl = `${SERVER_API_ADMIN_URL}api/menu/user`;

  header: HttpHeaders | undefined;

  constructor(
    private stateStorageService: StateStorageService,
    protected http: HttpClient,
    private userService: UserService,
    private accountService: AccountService,
    private authServerProvider: AuthServerProvider,
    private router: Router
  ) {}

  login(credentials: Login): Observable<Account | null> {
    return this.authServerProvider.login(credentials).pipe(mergeMap(() => this.accountService.identity(true)));
  }

  logout(): void {
    this.authServerProvider.logout().subscribe({ complete: () => this.accountService.authenticate(null) });
  }

  findByUser(userId: number): Observable<EntityArrayResponseType> {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
    return this.http.get<IMenuDto[]>(`${this.resourceMenuUrl}?userId=${userId}`, { headers: this.header, observe: 'response' });
  }

  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  getToken() {
    return this.authServerProvider.getToken();
  }

  getMenu(username: any): void {
    this.userService.find(username).subscribe((res: HttpResponse<IUser>) => {
      const user = res.body;
      this.pageRedirect = '';
      if (user?.id !== undefined && user.id !== null) {
        this.findByUser(user?.id).subscribe((resMenu: HttpResponse<IMenuDto[]>) => {
          if (resMenu.body) {
            this.menus = resMenu.body;
            this.stateStorageService.storeMenuInfos(this.menus);
          }
        });
        this.prenom = user.firstName?.charAt(0).toUpperCase();
        this.nom = user.lastName?.toUpperCase();
        this.role = user.authorities;
        this.role?.forEach(data => {
          if (data === 'ROLE_USER') {
            this.profil = 'Support Technique';
          }
          if (data === 'ROLE_ADMIN') {
            this.profil = 'Administrateur';
          }
        });
        this.findByUser(user.id).subscribe((resM: HttpResponse<IMenuDto[]>) => {
          this.menus = resM.body;
          this.stateStorageService.storeMenuInfos(this.menus);
          if (this.stateStorageService.getMenuInfos() !== null) {
            for (const menu of this.stateStorageService.getMenuInfos()) {
              if (menu.title === 'Tableau de bord') {
                if (menu.routerLink.split('/').length === 2) {
                  this.router.navigate([menu.routerLink.split('/')[1]]);
                  break;
                }
              }
            }
            return;
          }
        });
      }

      // this.router.navigate(['/home']);
    });
  }
}

import { Injectable } from '@angular/core';
import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MenuDto, IMenuDto } from 'app/shared/model/menuDto';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IUser } from 'app/admin/user-management/user-management.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { UserService } from 'app/entities/user/user.service';
import { Router } from '@angular/router';

// type EntityResponseType = HttpResponse<IMenuDto>;
type EntityArrayResponseType = HttpResponse<IMenuDto[]>;

@Injectable({
  providedIn: 'root',
})
export class SidebarService {
  toggled = false;
  _hasBackgroundImage = true;

  public resourceMenuUrl = SERVER_API_ADMIN_URL + 'api/menu/user';
  menus: MenuDto[] | null = [];
  prenom: any;
  nom: any;
  role: string[] | undefined;
  profil: any;
  pageRedirect: any;

  private header: HttpHeaders | undefined;

  constructor(
    protected http: HttpClient,
    private authServerProvider: AuthServerProvider,
    private stateStorageService: StateStorageService,
    private userService: UserService,
    private router: Router
  ) {}

  findAllMenus(): Observable<EntityArrayResponseType> {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
    return this.http.get<IMenuDto[]>(this.resourceMenuUrl, { headers: this.header, observe: 'response' });
  }

  findByRole(codeRole: string): Observable<EntityArrayResponseType> {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
    return this.http.get<IMenuDto[]>(`${this.resourceMenuUrl}?codeRole=${codeRole}`, { headers: this.header, observe: 'response' });
  }

  findByUser(userId: number): Observable<EntityArrayResponseType> {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
    return this.http.get<IMenuDto[]>(`${this.resourceMenuUrl}?userId=${userId}`, { headers: this.header, observe: 'response' });
  }
  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  toggle() {
    this.toggled = !this.toggled;
  }
  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  getSidebarState() {
    return this.toggled;
  }
  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  setSidebarState(state: boolean) {
    this.toggled = state;
  }
  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  getMenuList() {
    this.findAllMenus().subscribe((res: HttpResponse<IMenuDto[]>) => {
      this.menus = res.body;
    });
    return this.menus;
  }
  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  get hasBackgroundImage() {
    return this._hasBackgroundImage;
  }

  set hasBackgroundImage(hasBackgroundImage) {
    this._hasBackgroundImage = hasBackgroundImage;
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
            this.profil = 'Gestionnaire UDAM';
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

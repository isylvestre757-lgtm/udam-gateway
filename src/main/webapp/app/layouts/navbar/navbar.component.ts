import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { VERSION } from 'app/app.constants';
import { AccountService } from 'app/core/auth/account.service';
import { LoginService } from 'app/login/login.service';
import { ProfileService } from 'app/layouts/profiles/profile.service';
import { IUserInfos } from 'app/shared/model/userInfos';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { IMenuDto } from 'app/shared/model/menuDto';
import { IconName, IconProp } from '@fortawesome/fontawesome-svg-core';
import { SidebarService } from '../left-side-menu/sidebar.service';
import { UserService } from 'app/entities/user/user.service';
import { IUser } from 'app/admin/user-management/user-management.model';
import { animate, state, style, transition, trigger } from '@angular/animations';
// import { timer } from 'rxjs';

@Component({
  selector: 'jhi-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  animations: [
    trigger('slide', [state('up', style({ height: 0 })), state('down', style({ height: '*' })), transition('up <=> down', animate(200))]),
  ],
})
export class NavbarComponent implements OnInit {
  @Input() leftMenuHidden: boolean;
  public isCollapsed = true;
  public isCollapsed2 = true;
  menus: IMenuDto[] | undefined;
  inProduction?: boolean;
  isNavbarCollapsed = true;
  openAPIEnabled?: boolean;
  version = '';
  prenom: any;
  nom: any;
  profil: any;
  role?: string[];

  structureName?: string;
  icon: IconProp | undefined;
  public userInfos?: IUserInfos;

  constructor(
    private stateStorageService: StateStorageService,
    private loginService: LoginService,
    private accountService: AccountService,
    public sidebarservice: SidebarService,
    private userService: UserService,
    private profileService: ProfileService,
    private router: Router
  ) {
    this.leftMenuHidden = false;
    if (VERSION) {
      this.version = VERSION.toLowerCase().startsWith('v') ? VERSION : 'v' + VERSION;
    }
    /* const source = timer(250, 500);
    source.subscribe(val => {
      if (this.stateStorageService.getUserInfos() !== null) {
        this.structureName = this.stateStorageService.getUserInfos().libelleStructure;
      }
    });*/
  }

  /* ngOnInit(): void {
    this.icon = 'th-list' as IconName;
    this.getMenu();
    this.profileService.getProfileInfo().subscribe(profileInfo => {
      this.inProduction = profileInfo.inProduction;
      this.openAPIEnabled = profileInfo.openAPIEnabled;
    });
    
  }

  getMenu():void{
    for (const menu of this.stateStorageService.getMenuInfos()) {
      
      if (menu.title === 'Tableau de  bord') {
        menu.routerLink="/dashbord"
        //console.log("dans le forddd",menu.routerLink.split('/').length === 2)
          if (menu.routerLink.split('/').length === 2) {
            
              this.router.navigate([menu.routerLink.split('/')[1]]);
              break;
          }
      }
  }
  }

  */

  ngOnInit(): void {
    this.userInfos = this.stateStorageService.getUserInfos();

    this.icon = 'th-list' as IconName;
    this.profileService.getProfileInfo().subscribe(profileInfo => {
      this.inProduction = profileInfo.inProduction;
      this.openAPIEnabled = profileInfo.openAPIEnabled;
    });
  }

  getState(currentMenu: IMenuDto): string {
    if (currentMenu.active) {
      return 'down';
    } else {
      return 'up';
    }
  }

  collapseNavbar(): void {
    this.isNavbarCollapsed = true;
  }

  toggle(currentMenu: IMenuDto): void {
    console.log('currentMenu', currentMenu);
    if (currentMenu.type === 'dropdown') {
      if (this.menus !== undefined) {
        this.menus.forEach(element => {
          if (element === currentMenu) {
            currentMenu.active = !currentMenu.active;
          } else {
            element.active = false;
          }
        });
      }
    } else {
      //le routerLink doit étre un seul élément pour que ca marche
      if (currentMenu.routerLink.split('/').length === 2) {
        this.router.navigate([currentMenu.routerLink.split('/')[1]]);
      }
    }
  }

  login(): void {
    this.router.navigate(['/login']);
  }

  logout(): void {
    this.collapseNavbar();
    this.loginService.logout();
    this.router.navigate(['/login']);
  }

  toggleNavbar(): void {
    this.isNavbarCollapsed = !this.isNavbarCollapsed;
  }

  isAuthenticated(): boolean {
    // alert(this.stateStorageService.getMenuInfos()[0].submenus?.length);
    if (this.accountService.isAuthenticated()) {
      this.menus = this.stateStorageService.getMenuInfos();

      //console.log("menu.hede", this.menus)
    }
    return this.accountService.isAuthenticated();
  }

  getImageUrl(): string {
    return this.isAuthenticated() ? this.accountService.getImageUrl() : '';
  }

  /*getMenu(username:string):void {
  this.userService.find(username).subscribe((res: HttpResponse<IUser>) => {
      const user = res.body;
      this.prenom = user?.firstName!.charAt(0).toUpperCase();
      this.nom = user?.lastName!.toUpperCase();
      this.role = user?.authorities;
      this.role?.forEach(data => {
          // console.log(data);
          if (data === 'ROLE_USER') {
              this.profil = 'Support Technique';
          }
          if (data === 'ROLE_ADMIN') {
              this.profil = 'Administrateur';
          }
      });
      if(user!==null && user.id==null && user.id!==undefined){
      this.sidebarservice.findByUser(user.id).subscribe((res1: HttpResponse<IMenuDto[]>) => {
        if(res1.body!==null && res1.body!==undefined){
          this.menus = res1.body;
          this.stateStorageService.storeMenuInfos(this.menus);
          if (this.stateStorageService.getMenuInfos() !== null) {
              for (const menu of this.stateStorageService.getMenuInfos()) {
                  if (menu.title === 'Tableau de  bord') {
                      if (menu.routerLink.split('/').length === 2) {
                          this.router.navigate([menu.routerLink.split('/')[1]]);
                          break;
                      }
                  }
              }
              //return;
            }
           }
      });
    }
  });
}*/
}

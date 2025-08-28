/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Component, Input, OnInit } from '@angular/core';
import { SidebarService } from './sidebar.service';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { AccountService } from 'app/core/auth/account.service';
import { LoginService } from 'app/login/login.service';
import { Router } from '@angular/router';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { UserManagementService } from 'app/admin/user-management/service/user-management.service';

@Component({
  selector: 'jhi-left-side-menu',
  templateUrl: './left-side-menu.component.html',
  styles: [],
  styleUrls: ['./left-side-menu.component.scss'],
  animations: [
    trigger('slide', [state('up', style({ height: 0 })), state('down', style({ height: '*' })), transition('up <=> down', animate(200))]),
  ],
})
export class LeftSideMenuComponent implements OnInit {
  @Input() leftMenuHidden: boolean;
  public isCollapsed = true;
  public isCollapsed2 = true;
  menus: any;

  prenom: any;
  nom: any;
  profil: any;
  // eslint-disable-next-line @typescript-eslint/ban-types
  role: any | undefined;
  data: string | undefined;
  isNavbarCollapsed = true;
  constructor(
    private loginService: LoginService,
    private userService: UserManagementService,
    public sidebarservice: SidebarService,
    private accountService: AccountService,
    private stateStorageService: StateStorageService,
    private router: Router
  ) {
    this.leftMenuHidden = false;
  }

  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  ngOnInit() {
    if (this.stateStorageService.getUserInfos() !== null) {
      // this.sidebarservice.getMenu(this.stateStorageService.getUsergetUserInfos().login);
      // this.afficheMenu(this.stateStorageService.getUserInfos().login);
    }
  }

  getState(currentMenu: any): string {
    if (currentMenu.active) {
      return 'down';
    } else {
      return 'up';
    }
  }
  getSideBarState() {
    return this.sidebarservice.getSidebarState();
  }

  toggle(currentMenu: any) {
    if (currentMenu.type === 'dropdown') {
      this.menus.forEach((element: any) => {
        if (element === currentMenu) {
          currentMenu.active = !currentMenu.active;
        } else {
          element.active = false;
        }
      });
    }
  }

  // this.spinner.hide();
}

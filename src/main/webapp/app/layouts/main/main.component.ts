import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, ActivatedRouteSnapshot, NavigationEnd, NavigationError } from '@angular/router';
// import { SidebarService } from '../left-side-menu/sidebar.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';

import { AccountService } from 'app/core/auth/account.service';
import { ILocalite } from 'app/shared/model/localite.model';

@Component({
  selector: 'jhi-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.scss'],
})
export class MainComponent implements OnInit {
  structureLogoUrl?: string;
  structureName?: ILocalite;
  departementName?: string;
  constructor(
    private accountService: AccountService,
    private titleService: Title,
    private router: Router,
    private stateStorageService: StateStorageService // public sidebarservice: SidebarService
  ) {}

  ngOnInit(): void {
    this.structureLogoUrl = '../../../content/images/cmu-logo.png';
    //  try to log in automatically
    this.accountService.identity().subscribe();
    if (this.stateStorageService.getUserInfos() !== null) {
      this.structureLogoUrl = this.stateStorageService.getUserInfos().uriLogo;
      //this.structureName = this.stateStorageService.getUserInfos().libelleStructure;

      console.log('use inffffffff', this.stateStorageService.getUserInfosPersonnel());

      this.structureName = this.stateStorageService.getUserInfosPersonnel().departement; //getUserInfos().libelleStructure;
    }
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.updateTitle();
      }
      if (event instanceof NavigationError && event.error.status === 404) {
        this.router.navigate(['/404']);
      }
    });
  }
  //  eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  /* getSideBarState() {
    return this.sidebarservice.getSidebarState();
  }*/
  //  eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  /* hideSidebar() {
    this.sidebarservice.setSidebarState(true);
  }*/

  //  eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  /* isAuthenticated() {
    return this.accountService.isAuthenticated();
  }*/

  isAuthenticated(): boolean {
    if (this.accountService.isAuthenticated()) {
      if (
        this.stateStorageService.getUserInfos()?.libelleDepartement !== null &&
        this.stateStorageService.getUserInfos()?.codeRoleMetier === 'ROLE_ASSUREUR_UDAM'
      ) {
        this.departementName = 'MSD '.concat(this.stateStorageService.getUserInfos().libelleDepartement!);
      } else if (this.stateStorageService.getUserInfos().codeRoleMetier === 'ASSUREURCSU') {
        this.departementName = 'SEN CSU';
      } else if (this.stateStorageService.getUserInfos().codeRoleMetier === 'GESTUDAM') {
        this.departementName = 'GESTIONNAIRE';
      } else if (
        this.stateStorageService.getUserInfos().codeRoleMetier === 'SR' ||
        this.stateStorageService.getUserInfos().codeRoleMetier === 'CHEF_SR'
      ) {
        this.departementName = 'SR '.concat(this.stateStorageService.getUserInfos().libelleRegion!);
      } else {
        this.departementName = '';
      }
    } else {
      this.departementName = 'MSD';
    }
    return this.accountService.isAuthenticated();
  }

  private getPageTitle(routeSnapshot: ActivatedRouteSnapshot): string {
    let title: string = routeSnapshot.data['pageTitle'] ?? '';
    if (routeSnapshot.firstChild) {
      title = this.getPageTitle(routeSnapshot.firstChild) || title;
    }
    return title;
  }

  private updateTitle(): void {
    let pageTitle = this.getPageTitle(this.router.routerState.snapshot.root);
    if (!pageTitle) {
      pageTitle = "Unité Départementale de l'Assurance Maladie";
    }
    this.titleService.setTitle(pageTitle);
  }
}

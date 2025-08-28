import { Route, Routes } from '@angular/router';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { DashbordComponent } from './dashbord.component';
import { DashbordSRComponent } from './dashborsr.component';
import { DashbordNiveauCentralComponent } from './dashbordnc.component';
import { DashbordGestionnaireComponent } from './dashbordgest.component';
import { IndicateurMSDComponent } from './indicateurMSD.component';
import { ConventionTermeComponent } from './conventionTerme.component';
import { IndicateurSENCSUComponent } from './indicateurSENCSU.component';

export const DASHBORD_ROUTE: Routes = [
  {
    path: 'dashbord',
    component: DashbordComponent,
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Tableau de bord',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'conventionTerme',
    component: ConventionTermeComponent,
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Convention à terme',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'indicateursMSD',
    component: IndicateurMSDComponent,
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Indicateurs',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'indicateursSENCSU',
    component: IndicateurSENCSUComponent,
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Indicateurs',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'dashbord/sr',
    component: DashbordSRComponent,
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Tableau de bord',
    },
    canActivate: [UserRouteAccessService],
  },

  {
    path: 'dashbord/niveau-central',
    component: DashbordNiveauCentralComponent,
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Tableau de bord',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'dashbord/gestionnaire',
    component: DashbordGestionnaireComponent,
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Tableau de bord',
    },
    canActivate: [UserRouteAccessService],
  },
];

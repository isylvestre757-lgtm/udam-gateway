import { Routes } from '@angular/router';
import { RegistreAchatComponent } from './registre-achat.component';
import { RegistreAchatDetailComponent } from './registre-achat-detail.component';
import { RegistreAchatUpdateComponent } from './registre-achat-update.component';
import { RegistreAchatDeletePopupComponent } from './registre-achat-delete-dialog.component';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { RegistreAchatRoutingResolveService } from './registre-achat-routing-resolve.service';

export const registreAchatRoute: Routes = [
  {
    path: '',
    component: RegistreAchatComponent,
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'RegistreAchats',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: RegistreAchatDetailComponent,
    resolve: {
      registreAchat: RegistreAchatRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'RegistreAchats',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: RegistreAchatUpdateComponent,
    resolve: {
      registreAchat: RegistreAchatRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'RegistreAchats',
    },
    canActivate: [UserRouteAccessService],
  },
];

export const registreAchatPopupRoute: Routes = [
  {
    path: ':id/delete',
    component: RegistreAchatDeletePopupComponent,
    resolve: {
      registreAchat: RegistreAchatRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'RegistreAchats',
    },
    canActivate: [UserRouteAccessService],
    outlet: 'popup',
  },
];

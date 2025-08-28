import { Routes } from '@angular/router';
import { PaiementAchatComponent } from './paiement-achat.component';
import { PaiementAchatDetailComponent } from './paiement-achat-detail.component';
import { PaiementAchatUpdateComponent } from './paiement-achat-update.component';
import { PaiementAchatDeletePopupComponent } from './paiement-achat-delete-dialog.component';
import { PaiementAchatNewComponent } from '.';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { PaiementAchatRoutingResolveService } from './paiement-achat-routing-resolve.service';
import { RegistreAchatRoutingResolveService } from '../registre-achat/registre-achat-routing-resolve.service';

export const paiementAchatRoute: Routes = [
  {
    path: '',
    component: PaiementAchatComponent,
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'PaiementAchats',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: PaiementAchatDetailComponent,
    resolve: {
      paiementAchat: PaiementAchatRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'PaiementAchats',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: PaiementAchatUpdateComponent,
    resolve: {
      paiementAchat: PaiementAchatRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'PaiementAchats',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'registre-achat/:idRegistre',
    component: PaiementAchatNewComponent,
    resolve: {
      registreAchat: RegistreAchatRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'PaiementAchats',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: PaiementAchatUpdateComponent,
    resolve: {
      paiementAchat: PaiementAchatRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'PaiementAchats',
    },
    canActivate: [UserRouteAccessService],
  },
];

export const paiementAchatPopupRoute: Routes = [
  {
    path: ':id/delete',
    component: PaiementAchatDeletePopupComponent,
    resolve: {
      paiementAchat: PaiementAchatRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'PaiementAchats',
    },
    canActivate: [UserRouteAccessService],
    outlet: 'popup',
  },
];

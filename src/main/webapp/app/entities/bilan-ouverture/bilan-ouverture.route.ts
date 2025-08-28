import { Routes } from '@angular/router';
import { BilanOuvertureComponent } from './bilan-ouverture.component';
import { BilanOuvertureDetailComponent } from './bilan-ouverture-detail.component';
import { BilanOuvertureUpdateComponent } from './bilan-ouverture-update.component';
import { BilanOuvertureDeletePopupComponent } from './bilan-ouverture-delete-dialog.component';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { BilanOuvertureRoutingResolveService } from './bilan-ouverture-routing-resolve.service';

export const bilanOuvertureRoute: Routes = [
  {
    path: '',
    component: BilanOuvertureComponent,
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'BilanOuvertures',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: BilanOuvertureDetailComponent,
    resolve: {
      bilanOuverture: BilanOuvertureRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'BilanOuvertures',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: BilanOuvertureUpdateComponent,
    resolve: {
      bilanOuverture: BilanOuvertureRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'BilanOuvertures',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: BilanOuvertureUpdateComponent,
    resolve: {
      bilanOuverture: BilanOuvertureRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'BilanOuvertures',
    },
    canActivate: [UserRouteAccessService],
  },
];

export const bilanOuverturePopupRoute: Routes = [
  {
    path: ':id/delete',
    component: BilanOuvertureDeletePopupComponent,
    resolve: {
      bilanOuverture: BilanOuvertureRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'BilanOuvertures',
    },
    canActivate: [UserRouteAccessService],
    outlet: 'popup',
  },
];

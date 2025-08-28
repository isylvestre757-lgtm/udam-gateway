import { Routes } from '@angular/router';
import { RegimeTypePlanComptableComponent } from './regime-type-plan-comptable.component';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { RegimeTypePlanComptableDetailComponent } from './regime-type-plan-comptable-detail.component';
import { RegimeTypePlanComptableUpdateComponent } from './regime-type-plan-comptable-update.component';
import { RegimeTypePlanComptableRoutingResolveService } from './regime-type-plan-comptable-routing-resolve.service';

export const regimeTypePlanComptableRoute: Routes = [
  {
    path: '',
    component: RegimeTypePlanComptableComponent,
    resolve: {
      pagingParams: RegimeTypePlanComptableRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'Regime Type Plan Comptables',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: RegimeTypePlanComptableDetailComponent,
    resolve: {
      regimeTypePlanComptable: RegimeTypePlanComptableRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'RegimeTypePlanComptables',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: RegimeTypePlanComptableUpdateComponent,
    resolve: {
      regimeTypePlanComptable: RegimeTypePlanComptableRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'RegimeTypePlanComptables',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: RegimeTypePlanComptableUpdateComponent,
    resolve: {
      regimeTypePlanComptable: RegimeTypePlanComptableRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'RegimeTypePlanComptables',
    },
    canActivate: [UserRouteAccessService],
  },
];

/* export const regimeTypePlanComptablePopupRoute: Routes = [
    {
        path: '/:id/delete',
        component: RegimeTypePlanComptableDeletePopupComponent,
        resolve: {
            regimeTypePlanComptable: RegimeTypePlanComptableRoutingResolveService
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'RegimeTypePlanComptables'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
]; */

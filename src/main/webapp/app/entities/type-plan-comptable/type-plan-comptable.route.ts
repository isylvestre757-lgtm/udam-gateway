import { Routes } from '@angular/router';
import { TypePlanComptableComponent } from './type-plan-comptable.component';
import { TypePlanComptableDetailComponent } from './type-plan-comptable-detail.component';
import { TypePlanComptableUpdateComponent } from './type-plan-comptable-update.component';
import { TypePlanComptableDeletePopupComponent } from './type-plan-comptable-delete-dialog.component';
import { StructureTypePlanComptableComponent } from './structure-type-plan-comptable.component';
import { CompteStructureTypePlanComptableComponent } from './compte-structure-type-plan-comptable.component';
import { CompteUpdateAssureurComponent } from './compte-update-assureur.component';
import { CompteAddAssureurComponent } from './compte-add-assureur.component';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { CompteRoutingResolveService } from '../compte/compte-routing-resolve.service';
import { TypePlanComptableRoutingResolveService } from './type-plan-comptable-routing-resolve.service';

export const typePlanComptableRoute: Routes = [
  {
    path: 'compte-add-assureur/:id/edit',
    component: CompteAddAssureurComponent,
    resolve: {
      compte: CompteRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'compte-update-assureur/:id/edit',
    component: CompteUpdateAssureurComponent,
    resolve: {
      compte: CompteRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/cpt-str',
    component: CompteStructureTypePlanComptableComponent,
    resolve: {
      typePlanComptable: TypePlanComptableRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'TypePlanComptables',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: '',
    component: TypePlanComptableComponent,
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'TypePlanComptables',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TypePlanComptableDetailComponent,
    resolve: {
      typePlanComptable: TypePlanComptableRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'TypePlanComptables',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TypePlanComptableUpdateComponent,
    resolve: {
      typePlanComptable: TypePlanComptableRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'TypePlanComptables',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TypePlanComptableUpdateComponent,
    resolve: {
      typePlanComptable: TypePlanComptableRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'TypePlanComptables',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'structure',
    component: StructureTypePlanComptableComponent,
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'TypePlanComptables',
    },
    canActivate: [UserRouteAccessService],
  },
];

export const typePlanComptablePopupRoute: Routes = [
  {
    path: ':id/delete',
    component: TypePlanComptableDeletePopupComponent,
    resolve: {
      typePlanComptable: TypePlanComptableRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'TypePlanComptables',
    },
    canActivate: [UserRouteAccessService],
    outlet: 'popup',
  },
];

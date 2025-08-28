import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { BonPharmacieComponent } from '../list/bon-pharmacie.component';
import { BonPharmacieDetailComponent } from '../detail/bon-pharmacie-detail.component';
import { BonPharmacieUpdateComponent } from '../update/bon-pharmacie-update.component';
import { BonPharmacieRoutingResolveService } from './bon-pharmacie-routing-resolve.service';

const bonPharmacieRoute: Routes = [
  {
    path: '',
    component: BonPharmacieComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: BonPharmacieDetailComponent,
    resolve: {
      bonPharmacie: BonPharmacieRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: BonPharmacieUpdateComponent,
    resolve: {
      bonPharmacie: BonPharmacieRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: BonPharmacieUpdateComponent,
    resolve: {
      bonPharmacie: BonPharmacieRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(bonPharmacieRoute)],
  exports: [RouterModule],
})
export class BonPharmacieRoutingModule {}

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { PharmacieComponent } from '../list/pharmacie.component';
import { PharmacieDetailComponent } from '../detail/pharmacie-detail.component';
import { PharmacieUpdateComponent } from '../update/pharmacie-update.component';
import { PharmacieRoutingResolveService } from './pharmacie-routing-resolve.service';

const pharmacieRoute: Routes = [
  {
    path: '',
    component: PharmacieComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: PharmacieDetailComponent,
    resolve: {
      pharmacie: PharmacieRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: PharmacieUpdateComponent,
    resolve: {
      pharmacie: PharmacieRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: PharmacieUpdateComponent,
    resolve: {
      pharmacie: PharmacieRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(pharmacieRoute)],
  exports: [RouterModule],
})
export class PharmacieRoutingModule {}

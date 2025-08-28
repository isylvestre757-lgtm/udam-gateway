import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { FactGTraiteesComponent } from '../list/fact-g-traitees.component';
import { FactGTraiteesDetailComponent } from '../detail/fact-g-traitees-detail.component';
import { FactGTraiteesUpdateComponent } from '../update/fact-g-traitees-update.component';
import { FactGTraiteesRoutingResolveService } from './fact-g-traitees-routing-resolve.service';

const factGTraiteesRoute: Routes = [
  {
    path: '',
    component: FactGTraiteesComponent,
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: FactGTraiteesDetailComponent,
    resolve: {
      factureGlobale: FactGTraiteesRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: FactGTraiteesUpdateComponent,
    resolve: {
      factureGlobale: FactGTraiteesRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: FactGTraiteesUpdateComponent,
    resolve: {
      factureGlobale: FactGTraiteesRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(factGTraiteesRoute)],
  exports: [RouterModule],
})
export class FactGTraiteesRoutingModule {}

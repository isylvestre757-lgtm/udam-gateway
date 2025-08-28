import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ReceptionFactGComponent } from '../list/reception-fact-g.component';
import { ReceptionFactGDetailComponent } from '../detail/reception-fact-g-detail.component';
import { ReceptionFactGUpdateComponent } from '../update/reception-fact-g-update.component';
import { ReceptionFactGRoutingResolveService } from './reception-fact-g-routing-resolve.service';

const receptionFactGRoute: Routes = [
  {
    path: '',
    component: ReceptionFactGComponent,
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: ReceptionFactGDetailComponent,
    resolve: {
      factureGlobale: ReceptionFactGRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: ReceptionFactGUpdateComponent,
    resolve: {
      factureGlobale: ReceptionFactGRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: ReceptionFactGUpdateComponent,
    resolve: {
      factureGlobale: ReceptionFactGRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(receptionFactGRoute)],
  exports: [RouterModule],
})
export class ReceptionFactGRoutingModule {}

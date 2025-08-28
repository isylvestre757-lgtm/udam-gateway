import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { PrestataireSoinComponent } from '../list/prestataire-soin.component';
import { PrestataireSoinDetailComponent } from '../detail/prestataire-soin-detail.component';
import { PrestataireSoinUpdateComponent } from '../update/prestataire-soin-update.component';
import { PrestataireSoinRoutingResolveService } from './prestataire-soin-routing-resolve.service';

const prestataireSoinRoute: Routes = [
  {
    path: '',
    component: PrestataireSoinComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: PrestataireSoinDetailComponent,
    resolve: {
      prestataireSoin: PrestataireSoinRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: PrestataireSoinUpdateComponent,
    resolve: {
      prestataireSoin: PrestataireSoinRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: PrestataireSoinUpdateComponent,
    resolve: {
      prestataireSoin: PrestataireSoinRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(prestataireSoinRoute)],
  exports: [RouterModule],
})
export class PrestataireSoinRoutingModule {}

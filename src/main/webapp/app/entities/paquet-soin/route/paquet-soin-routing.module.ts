import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { PaquetSoinComponent } from '../list/paquet-soin.component';
import { PaquetSoinDetailComponent } from '../detail/paquet-soin-detail.component';
import { PaquetSoinUpdateComponent } from '../update/paquet-soin-update.component';
import { PaquetSoinRoutingResolveService } from './paquet-soin-routing-resolve.service';

const paquetSoinRoute: Routes = [
  {
    path: '',
    component: PaquetSoinComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: PaquetSoinDetailComponent,
    resolve: {
      paquetSoin: PaquetSoinRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: PaquetSoinUpdateComponent,
    resolve: {
      paquetSoin: PaquetSoinRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: PaquetSoinUpdateComponent,
    resolve: {
      paquetSoin: PaquetSoinRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(paquetSoinRoute)],
  exports: [RouterModule],
})
export class PaquetSoinRoutingModule {}

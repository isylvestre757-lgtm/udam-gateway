import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { PaquetSoinServiceOffertComponent } from '../list/paquet-soin-service-offert.component';
import { PaquetSoinServiceOffertDetailComponent } from '../detail/paquet-soin-service-offert-detail.component';
import { PaquetSoinServiceOffertUpdateComponent } from '../update/paquet-soin-service-offert-update.component';
import { PaquetSoinServiceOffertRoutingResolveService } from './paquet-soin-service-offert-routing-resolve.service';

const paquetSoinServiceOffertRoute: Routes = [
  {
    path: '',
    component: PaquetSoinServiceOffertComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: PaquetSoinServiceOffertDetailComponent,
    resolve: {
      paquetSoinServiceOffert: PaquetSoinServiceOffertRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: PaquetSoinServiceOffertUpdateComponent,
    resolve: {
      paquetSoinServiceOffert: PaquetSoinServiceOffertRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: PaquetSoinServiceOffertUpdateComponent,
    resolve: {
      paquetSoinServiceOffert: PaquetSoinServiceOffertRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(paquetSoinServiceOffertRoute)],
  exports: [RouterModule],
})
export class PaquetSoinServiceOffertRoutingModule {}

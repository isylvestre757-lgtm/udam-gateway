import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ServiceOffertConventionComponent } from '../list/service-offert-convention.component';
import { ServiceOffertConventionDetailComponent } from '../detail/service-offert-convention-detail.component';
import { ServiceOffertConventionUpdateComponent } from '../update/service-offert-convention-update.component';
import { ServiceOffertConventionRoutingResolveService } from './service-offert-convention-routing-resolve.service';

const serviceOffertConventionRoute: Routes = [
  {
    path: '',
    component: ServiceOffertConventionComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: ServiceOffertConventionDetailComponent,
    resolve: {
      serviceOffertConvention: ServiceOffertConventionRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: ServiceOffertConventionUpdateComponent,
    resolve: {
      serviceOffertConvention: ServiceOffertConventionRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: ServiceOffertConventionUpdateComponent,
    resolve: {
      serviceOffertConvention: ServiceOffertConventionRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(serviceOffertConventionRoute)],
  exports: [RouterModule],
})
export class ServiceOffertConventionRoutingModule {}

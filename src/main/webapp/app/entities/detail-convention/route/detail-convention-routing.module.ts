import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { DetailConventionComponent } from '../list/detail-convention.component';
import { DetailConventionDetailComponent } from '../detail/detail-convention-detail.component';
import { DetailConventionUpdateComponent } from '../update/detail-convention-update.component';
import { DetailConventionRoutingResolveService } from './detail-convention-routing-resolve.service';

const detailConventionRoute: Routes = [
  {
    path: '',
    component: DetailConventionComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: DetailConventionDetailComponent,
    resolve: {
      detailConvention: DetailConventionRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: DetailConventionUpdateComponent,
    resolve: {
      detailConvention: DetailConventionRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: DetailConventionUpdateComponent,
    resolve: {
      detailConvention: DetailConventionRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(detailConventionRoute)],
  exports: [RouterModule],
})
export class DetailConventionRoutingModule {}

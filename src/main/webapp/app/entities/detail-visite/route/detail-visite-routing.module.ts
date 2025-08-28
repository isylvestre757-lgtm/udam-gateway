import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { DetailVisiteComponent } from '../list/detail-visite.component';
import { DetailVisiteDetailComponent } from '../detail/detail-visite-detail.component';
import { DetailVisiteUpdateComponent } from '../update/detail-visite-update.component';
import { DetailVisiteRoutingResolveService } from './detail-visite-routing-resolve.service';

const detailVisiteRoute: Routes = [
  {
    path: '',
    component: DetailVisiteComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: DetailVisiteDetailComponent,
    resolve: {
      detailVisite: DetailVisiteRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: DetailVisiteUpdateComponent,
    resolve: {
      detailVisite: DetailVisiteRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: DetailVisiteUpdateComponent,
    resolve: {
      detailVisite: DetailVisiteRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(detailVisiteRoute)],
  exports: [RouterModule],
})
export class DetailVisiteRoutingModule {}

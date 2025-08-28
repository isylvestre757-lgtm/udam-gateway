import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { IntervalleComponent } from '../list/intervalle.component';
import { IntervalleDetailComponent } from '../detail/intervalle-detail.component';
import { IntervalleUpdateComponent } from '../update/intervalle-update.component';
import { IntervalleRoutingResolveService } from './intervalle-routing-resolve.service';

const intervalleRoute: Routes = [
  {
    path: '',
    component: IntervalleComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: IntervalleDetailComponent,
    resolve: {
      intervalle: IntervalleRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: IntervalleUpdateComponent,
    resolve: {
      intervalle: IntervalleRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: IntervalleUpdateComponent,
    resolve: {
      intervalle: IntervalleRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(intervalleRoute)],
  exports: [RouterModule],
})
export class IntervalleRoutingModule {}

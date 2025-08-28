import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { MutuelleComponent } from '../list/mutuelle.component';
import { MutuelleDetailComponent } from '../detail/mutuelle-detail.component';
import { MutuelleUpdateComponent } from '../update/mutuelle-update.component';
import { MutuelleRoutingResolveService } from './mutuelle-routing-resolve.service';

const mutuelleRoute: Routes = [
  {
    path: '',
    component: MutuelleComponent,
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: MutuelleDetailComponent,
    resolve: {
      mutuelle: MutuelleRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: MutuelleUpdateComponent,
    resolve: {
      mutuelle: MutuelleRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: MutuelleUpdateComponent,
    resolve: {
      mutuelle: MutuelleRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(mutuelleRoute)],
  exports: [RouterModule],
})
export class MutuelleRoutingModule {}

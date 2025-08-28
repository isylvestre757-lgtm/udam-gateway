import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { NatureOperationComponent } from '../list/nature-operation.component';
import { NatureOperationDetailComponent } from '../detail/nature-operation-detail.component';
import { NatureOperationUpdateComponent } from '../update/nature-operation-update.component';
import { NatureOperationRoutingResolveService } from './nature-operation-routing-resolve.service';

const natureOperationRoute: Routes = [
  {
    path: '',
    component: NatureOperationComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: NatureOperationDetailComponent,
    resolve: {
      natureOperation: NatureOperationRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: NatureOperationUpdateComponent,
    resolve: {
      natureOperation: NatureOperationRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: NatureOperationUpdateComponent,
    resolve: {
      natureOperation: NatureOperationRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(natureOperationRoute)],
  exports: [RouterModule],
})
export class NatureOperationRoutingModule {}

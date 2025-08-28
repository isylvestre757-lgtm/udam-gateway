import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TransfertComponent } from '../list/transfert.component';
import { TransfertDetailComponent } from '../detail/transfert-detail.component';
import { TransfertUpdateComponent } from '../update/transfert-update.component';
import { TransfertRoutingResolveService } from './transfert-routing-resolve.service';

const transfertRoute: Routes = [
  {
    path: '',
    component: TransfertComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TransfertDetailComponent,
    resolve: {
      transfert: TransfertRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TransfertUpdateComponent,
    resolve: {
      transfert: TransfertRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TransfertUpdateComponent,
    resolve: {
      transfert: TransfertRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(transfertRoute)],
  exports: [RouterModule],
})
export class TransfertRoutingModule {}

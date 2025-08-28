import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { CarteComponent } from '../list/carte.component';
import { CarteDetailComponent } from '../detail/carte-detail.component';
import { CarteUpdateComponent } from '../update/carte-update.component';
import { CarteRoutingResolveService } from './carte-routing-resolve.service';

const carteRoute: Routes = [
  {
    path: '',
    component: CarteComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: CarteDetailComponent,
    resolve: {
      carte: CarteRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: CarteUpdateComponent,
    resolve: {
      carte: CarteRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: CarteUpdateComponent,
    resolve: {
      carte: CarteRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(carteRoute)],
  exports: [RouterModule],
})
export class CarteRoutingModule {}

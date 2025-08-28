import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { HistoriquebenefquitteComponent } from '../list/historiquebenefquitte.component';
import { HistoriquebenefquitteDetailComponent } from '../detail/historiquebenefquitte-detail.component';
import { HistoriquebenefquitteUpdateComponent } from '../update/historiquebenefquitte-update.component';
import { HistoriquebenefquitteRoutingResolveService } from './historiquebenefquitte-routing-resolve.service';

const historiquebenefquitteRoute: Routes = [
  {
    path: '',
    component: HistoriquebenefquitteComponent,
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: HistoriquebenefquitteDetailComponent,
    resolve: {
      historiquebenefquitte: HistoriquebenefquitteRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: HistoriquebenefquitteUpdateComponent,
    resolve: {
      historiquebenefquitte: HistoriquebenefquitteRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: HistoriquebenefquitteUpdateComponent,
    resolve: {
      historiquebenefquitte: HistoriquebenefquitteRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(historiquebenefquitteRoute)],
  exports: [RouterModule],
})
export class HistoriquebenefquitteRoutingModule {}

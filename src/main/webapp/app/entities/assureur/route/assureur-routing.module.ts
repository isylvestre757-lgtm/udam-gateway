import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { AssureurDetailComponent } from '../detail/assureur-detail.component';
import { AssureurComponent } from '../list/assureur.component';
import { AssureurListuserComponent } from '../listuser/assureur-listuser.component';
import { AssureurUpdateComponent } from '../update/assureur-update.component';
import { AssureurRoutingResolveService } from './assureur-routing-resolve.service';

const assureurRoute: Routes = [
  {
    path: '',
    component: AssureurComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: AssureurUpdateComponent,
    resolve: {
      structure: AssureurRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: AssureurUpdateComponent,
    resolve: {
      structure: AssureurRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: AssureurDetailComponent,
    resolve: {
      structure: AssureurRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/listUsers',
    component: AssureurListuserComponent,
    resolve: {
      structure: AssureurRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  /*{
    path: 'list-exclus',
    component: ExclusionServiceListExclusComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },*/
  /*{
    path: ':idEmploye/view',
    component: EmployeDetailComponent,
    resolve: {
      employe: EmployeRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },*/
  /*{
    path: 'new',
    component: AssureurUpdateComponent,
    canActivate: [UserRouteAccessService],
  },*/
  /*{
    path: ':idEmploye/edit',
    component: EmployeUpdateComponent,
    resolve: {
      employe: EmployeRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },*/
];

@NgModule({
  imports: [RouterModule.forChild(assureurRoute)],
  exports: [RouterModule],
})
export class AssureurRoutingModule {}

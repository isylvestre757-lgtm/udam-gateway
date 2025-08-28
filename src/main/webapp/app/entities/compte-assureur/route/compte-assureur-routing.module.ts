import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { AssureurRoutingResolveService } from 'app/entities/assureur/route/assureur-routing-resolve.service';
import { CompteAssureurAdduserComponent } from '../add/compte-assureur-adduser.component';
import { CompteAssureurDetailComponent } from '../detail/compte-assureur-detail.component';
import { CompteAssureurListComponent } from '../list/compte-assureur-list.component';
import { CompteAssureurUpdateComponent } from '../update/compte-assureur-update.component';
import { CompteAssureurRoutingResolveService } from './compte-assureur-routing-resolve.service';

const compteAssureurRoute: Routes = [
  {
    path: '',
    component: CompteAssureurListComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/addUser',
    component: CompteAssureurAdduserComponent,
    resolve: {
      personne: CompteAssureurRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':idAssureur/new',
    component: CompteAssureurUpdateComponent,
    resolve: {
      structure: AssureurRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/:idAssureur/edit',
    component: CompteAssureurUpdateComponent,
    resolve: {
      personne: CompteAssureurRoutingResolveService,
      structure: AssureurRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/:idAssureur/view',
    component: CompteAssureurDetailComponent,
    resolve: {
      personne: CompteAssureurRoutingResolveService,
      structure: AssureurRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(compteAssureurRoute)],
  exports: [RouterModule],
})
export class CompteAssureurRoutingModule {}

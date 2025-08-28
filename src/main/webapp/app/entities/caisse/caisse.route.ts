import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { CaisseService } from './caisse.service';
import { CaisseComponent } from './caisse.component';
import { CaisseDetailComponent } from './caisse-detail.component';
import { CaisseUpdateComponent } from './caisse-update.component';
import { Caisse, ICaisse } from './model/caisse.model';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { CaisseRoutingResolveService } from './caisse-routing-resolve.service';

export const caisseRoute: Routes = [
  {
    path: '',
    component: CaisseComponent,
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'Caisses',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: CaisseDetailComponent,
    resolve: {
      caisse: CaisseRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Caisses',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: CaisseUpdateComponent,
    resolve: {
      caisse: CaisseRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Caisses',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: CaisseUpdateComponent,
    resolve: {
      caisse: CaisseRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Caisses',
    },
    canActivate: [UserRouteAccessService],
  },
];

/*export const caissePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: CaisseDeletePopupComponent,
        resolve: {
            caisse: CaisseResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Caisses'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];*/

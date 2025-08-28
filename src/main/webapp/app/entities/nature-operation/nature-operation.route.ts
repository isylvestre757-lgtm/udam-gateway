import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { NatureOperationService } from './nature-operation.service';
import { NatureOperationComponent } from './nature-operation.component';
import { NatureOperationDetailComponent } from './nature-operation-detail.component';
import { NatureOperationUpdateComponent } from './nature-operation-update.component';
import { INatureOperation, NatureOperation } from './model/nature-operation.model';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { NatureOperationRoutingResolveService } from './nature-operation-routing-resolve.service';

export const natureOperationRoute: Routes = [
  {
    path: '',
    component: NatureOperationComponent,
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'Nature Operations',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: NatureOperationDetailComponent,
    resolve: {
      natureOperation: NatureOperationRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Nature Operations',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: NatureOperationUpdateComponent,
    resolve: {
      natureOperation: NatureOperationRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Nature Operations',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: NatureOperationUpdateComponent,
    resolve: {
      natureOperation: NatureOperationRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Nature Operations',
    },
    canActivate: [UserRouteAccessService],
  },
];

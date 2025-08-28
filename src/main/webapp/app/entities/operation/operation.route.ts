import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { OperationService } from './operation.service';
import { OperationComponent } from './operation.component';
import { OperationDetailComponent } from './operation-detail.component';
import { OperationUpdateComponent } from './operation-update.component';
import { OperationDeletePopupComponent } from './operation-delete-dialog.component';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { OperationRoutingResolveService } from './operation-routing-resolve.service';

export const operationRoute: Routes = [
  {
    path: '',
    component: OperationComponent,
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'Operations',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: OperationDetailComponent,
    resolve: {
      operation: OperationRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Operations',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: OperationUpdateComponent,
    resolve: {
      operation: OperationRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Operations',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: OperationUpdateComponent,
    resolve: {
      operation: OperationRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Operations',
    },
    canActivate: [UserRouteAccessService],
  },
];

export const operationPopupRoute: Routes = [
  {
    path: ':id/delete',
    component: OperationDeletePopupComponent,
    resolve: {
      operation: OperationRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Operations',
    },
    canActivate: [UserRouteAccessService],
    outlet: 'popup',
  },
];

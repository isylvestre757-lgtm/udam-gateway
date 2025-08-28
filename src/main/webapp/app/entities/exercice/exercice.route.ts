import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ExerciceService } from './exercice.service';
import { ExerciceComponent } from './exercice.component';
import { ExerciceDetailComponent } from './exercice-detail.component';
import { ExerciceUpdateComponent } from './exercice-update.component';
import { ExerciceDeletePopupComponent } from './exercice-delete-dialog.component';
import { Exercice, IExercice } from './model/exercice.model';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ExerciceRoutingResolveService } from './exercice-routing-resolve.service';

export const exerciceRoute: Routes = [
  {
    path: '',
    component: ExerciceComponent,
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'Exercices',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: ExerciceDetailComponent,
    resolve: {
      exercice: ExerciceRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Exercices',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: ExerciceUpdateComponent,
    resolve: {
      exercice: ExerciceRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Exercices',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: ExerciceUpdateComponent,
    resolve: {
      exercice: ExerciceRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Exercices',
    },
    canActivate: [UserRouteAccessService],
  },
];

export const exercicePopupRoute: Routes = [
  {
    path: ':id/delete',
    component: ExerciceDeletePopupComponent,
    resolve: {
      exercice: ExerciceRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Exercices',
    },
    canActivate: [UserRouteAccessService],
    outlet: 'popup',
  },
];

import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { CompteBancaireService } from './compte-bancaire.service';
import { CompteBancaireComponent } from './compte-bancaire.component';
import { CompteBancaireDetailComponent } from './compte-bancaire-detail.component';
import { CompteBancaireUpdateComponent } from './compte-bancaire-update.component';
import { ICompteBancaire } from './model/compte-bancaire.model';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { CompteBancaireRoutingResolveService } from './compte-bancaire-routing-resolve.service';

export const compteBancaireRoute: Routes = [
  {
    path: '',
    component: CompteBancaireComponent,
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'CompteBancaires',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: CompteBancaireDetailComponent,
    resolve: {
      compteBancaire: CompteBancaireRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'CompteBancaires',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: CompteBancaireUpdateComponent,
    resolve: {
      compteBancaire: CompteBancaireRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'CompteBancaires',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: CompteBancaireUpdateComponent,
    resolve: {
      compteBancaire: CompteBancaireRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'CompteBancaires',
    },
    canActivate: [UserRouteAccessService],
  },
];

import { Routes } from '@angular/router';
import { SchemaComptableComponent } from './schema-comptable.component';
import { SchemaComptableDetailComponent } from './schema-comptable-detail.component';
import { SchemaComptableUpdateComponent } from './schema-comptable-update.component';
import { SchemaComptableResolve } from './schema-comptable-routing-resolve.service';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';

export const schemaComptableRoute: Routes = [
  {
    path: '',
    component: SchemaComptableComponent,
    resolve: {
      pagingParams: SchemaComptableResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'Schema Comptables',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: SchemaComptableDetailComponent,
    resolve: {
      schemaComptable: SchemaComptableResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Schema Comptables',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: SchemaComptableUpdateComponent,
    resolve: {
      schemaComptable: SchemaComptableResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'SchemaComptables',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: SchemaComptableUpdateComponent,
    resolve: {
      schemaComptable: SchemaComptableResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Schema Comptables',
    },
    canActivate: [UserRouteAccessService],
  },
];

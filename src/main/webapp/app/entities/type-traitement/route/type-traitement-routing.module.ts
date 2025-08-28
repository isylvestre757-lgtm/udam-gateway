import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TypeTraitementComponent } from '../list/type-traitement.component';
import { TypeTraitementDetailComponent } from '../detail/type-traitement-detail.component';
import { TypeTraitementUpdateComponent } from '../update/type-traitement-update.component';
import { TypeTraitementRoutingResolveService } from './type-traitement-routing-resolve.service';

const typeTraitementRoute: Routes = [
  {
    path: '',
    component: TypeTraitementComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TypeTraitementDetailComponent,
    resolve: {
      typeTraitement: TypeTraitementRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TypeTraitementUpdateComponent,
    resolve: {
      typeTraitement: TypeTraitementRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TypeTraitementUpdateComponent,
    resolve: {
      typeTraitement: TypeTraitementRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(typeTraitementRoute)],
  exports: [RouterModule],
})
export class TypeTraitementRoutingModule {}

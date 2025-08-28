import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TypeCotisationComponent } from '../list/type-cotisation.component';
import { TypeCotisationDetailComponent } from '../detail/type-cotisation-detail.component';
import { TypeCotisationUpdateComponent } from '../update/type-cotisation-update.component';
import { TypeCotisationRoutingResolveService } from './type-cotisation-routing-resolve.service';

const typeCotisationRoute: Routes = [
  {
    path: '',
    component: TypeCotisationComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TypeCotisationDetailComponent,
    resolve: {
      typeCotisation: TypeCotisationRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TypeCotisationUpdateComponent,
    resolve: {
      typeCotisation: TypeCotisationRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TypeCotisationUpdateComponent,
    resolve: {
      typeCotisation: TypeCotisationRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(typeCotisationRoute)],
  exports: [RouterModule],
})
export class TypeCotisationRoutingModule {}

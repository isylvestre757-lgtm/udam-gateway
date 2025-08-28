import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TypeGroupeComponent } from '../list/type-groupe.component';
import { TypeGroupeDetailComponent } from '../detail/type-groupe-detail.component';
import { TypeGroupeUpdateComponent } from '../update/type-groupe-update.component';
import { TypeGroupeRoutingResolveService } from './type-groupe-routing-resolve.service';

const typeGroupeRoute: Routes = [
  {
    path: '',
    component: TypeGroupeComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TypeGroupeDetailComponent,
    resolve: {
      typeGroupe: TypeGroupeRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TypeGroupeUpdateComponent,
    resolve: {
      typeGroupe: TypeGroupeRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TypeGroupeUpdateComponent,
    resolve: {
      typeGroupe: TypeGroupeRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(typeGroupeRoute)],
  exports: [RouterModule],
})
export class TypeGroupeRoutingModule {}

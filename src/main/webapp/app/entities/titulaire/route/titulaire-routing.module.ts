import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TitulaireComponent } from '../list/titulaire.component';
import { TitulaireDetailComponent } from '../detail/titulaire-detail.component';
import { TitulaireUpdateComponent } from '../update/titulaire-update.component';
import { TitulaireRoutingResolveService } from './titulaire-routing-resolve.service';

const titulaireRoute: Routes = [
  {
    path: '',
    component: TitulaireComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TitulaireDetailComponent,
    resolve: {
      titulaire: TitulaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TitulaireUpdateComponent,
    resolve: {
      titulaire: TitulaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TitulaireUpdateComponent,
    resolve: {
      titulaire: TitulaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(titulaireRoute)],
  exports: [RouterModule],
})
export class TitulaireRoutingModule {}

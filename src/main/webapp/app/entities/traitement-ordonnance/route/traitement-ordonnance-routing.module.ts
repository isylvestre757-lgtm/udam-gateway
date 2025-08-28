import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TraitementOrdonnanceComponent } from '../list/traitement-ordonnance.component';
import { TraitementOrdonnanceDetailComponent } from '../detail/traitement-ordonnance-detail.component';
import { TraitementOrdonnanceUpdateComponent } from '../update/traitement-ordonnance-update.component';
import { TraitementOrdonnanceRoutingResolveService } from './traitement-ordonnance-routing-resolve.service';

const traitementOrdonnanceRoute: Routes = [
  {
    path: '',
    component: TraitementOrdonnanceComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TraitementOrdonnanceDetailComponent,
    resolve: {
      traitementOrdonnance: TraitementOrdonnanceRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TraitementOrdonnanceUpdateComponent,
    resolve: {
      traitementOrdonnance: TraitementOrdonnanceRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TraitementOrdonnanceUpdateComponent,
    resolve: {
      traitementOrdonnance: TraitementOrdonnanceRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(traitementOrdonnanceRoute)],
  exports: [RouterModule],
})
export class TraitementOrdonnanceRoutingModule {}

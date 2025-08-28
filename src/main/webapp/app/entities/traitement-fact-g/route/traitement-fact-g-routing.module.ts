import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TraitementFactGComponent } from '../list/traitement-fact-g.component';
import { TraitementFactGDetailComponent } from '../detail/traitement-fact-g-detail.component';
import { TraitementFactGUpdateComponent } from '../update/traitement-fact-g-update.component';
import { TraitementFactGRoutingResolveService } from './traitement-fact-g-routing-resolve.service';

const traitementFactGRoute: Routes = [
  {
    path: '',
    component: TraitementFactGComponent,
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TraitementFactGDetailComponent,
    resolve: {
      factureGlobale: TraitementFactGRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TraitementFactGUpdateComponent,
    resolve: {
      factureGlobale: TraitementFactGRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TraitementFactGUpdateComponent,
    resolve: {
      factureGlobale: TraitementFactGRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(traitementFactGRoute)],
  exports: [RouterModule],
})
export class TraitementFactGRoutingModule {}

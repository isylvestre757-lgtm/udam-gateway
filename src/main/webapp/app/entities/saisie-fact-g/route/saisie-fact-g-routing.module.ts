import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { SaisieFactGComponent } from '../list/saisie-fact-g.component';
import { SaisieFactGDetailComponent } from '../detail/saisie-fact-g-detail.component';
import { SaisieFactGUpdateComponent } from '../update/saisie-fact-g-update.component';
import { SaisieFactGRoutingResolveService } from './saisie-fact-g-routing-resolve.service';

const saisieFactGRoute: Routes = [
  {
    path: '',
    component: SaisieFactGComponent,
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: SaisieFactGDetailComponent,
    resolve: {
      factureGlobale: SaisieFactGRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: SaisieFactGUpdateComponent,
    resolve: {
      factureGlobale: SaisieFactGRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: SaisieFactGUpdateComponent,
    resolve: {
      factureGlobale: SaisieFactGRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(saisieFactGRoute)],
  exports: [RouterModule],
})
export class SaisieFactGRoutingModule {}

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { FactIndivGenComponent } from '../list/fact-indiv-gen.component';
import { FactIndivGenDetailComponent } from '../detail/fact-indiv-gen-detail.component';
import { FactIndivGenRoutingResolveService } from './fact-indiv-gen-routing-resolve.service';

const factIndivGenRoute: Routes = [
  {
    path: '',
    component: FactIndivGenComponent,
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: FactIndivGenDetailComponent,
    resolve: {
      factIndivGen: FactIndivGenRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(factIndivGenRoute)],
  exports: [RouterModule],
})
export class FactIndivGenRoutingModule {}

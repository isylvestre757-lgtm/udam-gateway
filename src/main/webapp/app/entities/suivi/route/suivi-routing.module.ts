import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { SuiviComponent } from '../list/suivi.component';
import { SuiviRoutingResolveService } from './suivi-routing-resolve.service';

const suiviRoute: Routes = [
  {
    path: '',
    component: SuiviComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(suiviRoute)],
  exports: [RouterModule],
})
export class SuiviRoutingModule {}

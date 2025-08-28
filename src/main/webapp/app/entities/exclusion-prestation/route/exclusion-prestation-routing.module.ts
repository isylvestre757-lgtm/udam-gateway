import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ExclusionPrestationComponent } from '../list/exclusion-prestation.component';
import { ExclusionPrestationListExclusComponent } from '../list-prestation-exclus/exclusion-prestation-list-exclus.component';

const exclusionPrestationRoute: Routes = [
  {
    path: '',
    component: ExclusionPrestationComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },

  {
    path: 'list-exclus',
    component: ExclusionPrestationListExclusComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(exclusionPrestationRoute)],
  exports: [RouterModule],
})
export class ExclusionPrestationRoutingModule {}

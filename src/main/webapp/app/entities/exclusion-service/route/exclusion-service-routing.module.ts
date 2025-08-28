import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ExclusionServiceComponent } from '../list/exclusion-service.component';
import { ExclusionServiceListExclusComponent } from '../list-service-exclus/exclusion-service-list-exclus.component';

const exclusionServiceRoute: Routes = [
  {
    path: '',
    component: ExclusionServiceComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'list-exclus',
    component: ExclusionServiceListExclusComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(exclusionServiceRoute)],
  exports: [RouterModule],
})
export class ExclusionServiceRoutingModule {}

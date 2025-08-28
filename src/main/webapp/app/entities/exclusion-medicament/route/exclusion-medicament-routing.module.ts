import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ExclusionMedicamentComponent } from '../list/exclusion-medicament.component';
import { ExclusionMedicamentListExclusComponent } from '../list-medicament-exclus/exclusion-medicament-list-exclus.component';

const exclusionMedicamentRoute: Routes = [
  {
    path: '',
    component: ExclusionMedicamentComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'list-exclus',
    component: ExclusionMedicamentListExclusComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  /* {
   path: ':id/view',
    component: ExclusionServiceDetailComponent,
    resolve: {
      exclusionService: ExclusionServiceRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: ExclusionServiceUpdateComponent,
    resolve: {
      exclusionService: ExclusionServiceRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: ExclusionServiceUpdateComponent,
    resolve: {
      exclusionService: ExclusionServiceRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },*/
];

@NgModule({
  imports: [RouterModule.forChild(exclusionMedicamentRoute)],
  exports: [RouterModule],
})
export class ExclusionMedicamentRoutingModule {}

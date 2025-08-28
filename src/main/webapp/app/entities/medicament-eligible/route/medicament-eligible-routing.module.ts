import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { MedicamentEligibleComponent } from '../list/medicament-eligible.component';
import { MedicamentEligibleDetailComponent } from '../detail/medicament-eligible-detail.component';
import { MedicamentEligibleUpdateComponent } from '../update/medicament-eligible-update.component';
import { MedicamentEligibleRoutingResolveService } from './medicament-eligible-routing-resolve.service';

const medicamentEligibleRoute: Routes = [
  {
    path: '',
    component: MedicamentEligibleComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: MedicamentEligibleDetailComponent,
    resolve: {
      medicamentEligible: MedicamentEligibleRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: MedicamentEligibleUpdateComponent,
    resolve: {
      medicamentEligible: MedicamentEligibleRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: MedicamentEligibleUpdateComponent,
    resolve: {
      medicamentEligible: MedicamentEligibleRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(medicamentEligibleRoute)],
  exports: [RouterModule],
})
export class MedicamentEligibleRoutingModule {}

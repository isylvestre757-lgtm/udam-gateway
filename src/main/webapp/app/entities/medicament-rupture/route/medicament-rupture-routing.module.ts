import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { MedicamentListRuptureComponent } from '../list-medicament-rupts/medicament-list-rupts.component';
import { MedicamentRuptureComponent } from '../list/medicament-rupture.component';

const medicamentRuptureRoute: Routes = [
  {
    path: '',
    component: MedicamentRuptureComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },

  {
    path: 'rupture',
    component: MedicamentListRuptureComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(medicamentRuptureRoute)],
  exports: [RouterModule],
})
export class MedicamentRuptureRoutingModule {}

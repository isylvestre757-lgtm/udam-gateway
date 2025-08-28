import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TarificationForfaitaireComponent } from '../list/tarification-forfaitaire.component';
import { TarificationForfaitaireDetailComponent } from '../detail/tarification-forfaitaire-detail.component';
import { TarificationForfaitaireUpdateComponent } from '../update/tarification-forfaitaire-update.component';
import { TarificationForfaitaireRoutingResolveService } from './tarification-forfaitaire-routing-resolve.service';

const tarificationForfaitaireRoute: Routes = [
  {
    path: '',
    component: TarificationForfaitaireComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TarificationForfaitaireDetailComponent,
    resolve: {
      tarificationForfaitaire: TarificationForfaitaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TarificationForfaitaireUpdateComponent,
    resolve: {
      tarificationForfaitaire: TarificationForfaitaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TarificationForfaitaireUpdateComponent,
    resolve: {
      tarificationForfaitaire: TarificationForfaitaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(tarificationForfaitaireRoute)],
  exports: [RouterModule],
})
export class TarificationForfaitaireRoutingModule {}

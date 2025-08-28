import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ProfilPrestataireComponent } from '../list/profil-prestataire.component';
import { ProfilPrestataireDetailComponent } from '../detail/profil-prestataire-detail.component';
import { ProfilPrestataireUpdateComponent } from '../update/profil-prestataire-update.component';
import { ProfilPrestataireRoutingResolveService } from './profil-prestataire-routing-resolve.service';

const profilPrestataireRoute: Routes = [
  {
    path: '',
    component: ProfilPrestataireComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: ProfilPrestataireDetailComponent,
    resolve: {
      profilPrestataire: ProfilPrestataireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: ProfilPrestataireUpdateComponent,
    resolve: {
      profilPrestataire: ProfilPrestataireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: ProfilPrestataireUpdateComponent,
    resolve: {
      profilPrestataire: ProfilPrestataireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(profilPrestataireRoute)],
  exports: [RouterModule],
})
export class ProfilPrestataireRoutingModule {}

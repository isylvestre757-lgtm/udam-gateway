import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TypeBeneficiaireComponent } from '../list/type-beneficiaire.component';
import { TypeBeneficiaireDetailComponent } from '../detail/type-beneficiaire-detail.component';
import { TypeBeneficiaireUpdateComponent } from '../update/type-beneficiaire-update.component';
import { TypeBeneficiaireRoutingResolveService } from './type-beneficiaire-routing-resolve.service';

const typeBeneficiaireRoute: Routes = [
  {
    path: '',
    component: TypeBeneficiaireComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TypeBeneficiaireDetailComponent,
    resolve: {
      typeBeneficiaire: TypeBeneficiaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TypeBeneficiaireUpdateComponent,
    resolve: {
      typeBeneficiaire: TypeBeneficiaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TypeBeneficiaireUpdateComponent,
    resolve: {
      typeBeneficiaire: TypeBeneficiaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(typeBeneficiaireRoute)],
  exports: [RouterModule],
})
export class TypeBeneficiaireRoutingModule {}

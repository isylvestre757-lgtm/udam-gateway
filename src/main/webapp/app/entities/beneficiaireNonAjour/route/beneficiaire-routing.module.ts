import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { BeneficiaireDetailComponent } from '../detail/beneficiaire-detail.component';
import { BeneficiaireRoutingResolveService } from './beneficiaire-routing-resolve.service';
import { BeneficiaireDetailCouponGarantiComponent } from 'app/entities/beneficiaire/detailCouponGaranti/beneficiaire-detail.component';
import { BeneficiaireDetailCarteBeneficiaireComponent } from 'app/entities/beneficiaire/detailCarteBeneficiaire/beneficiaire-detail.component';
import { BeneficiaireAjourComponent } from 'app/entities/beneficiaireAjour/list/beneficiaire.component';
import { BeneficiaireNonAjourComponent } from 'app/entities/beneficiaireNonAjour/list/beneficiaire.component';

const beneficiaireRoute: Routes = [
  {
    path: ':id/view',
    component: BeneficiaireDetailComponent,

    resolve: {
      beneficiaire: BeneficiaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/couponGarantie/view',
    component: BeneficiaireDetailCouponGarantiComponent,

    resolve: {
      beneficiaire: BeneficiaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/carteBeneficiaire/view',
    component: BeneficiaireDetailCarteBeneficiaireComponent,

    resolve: {
      beneficiaire: BeneficiaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: '',
    component: BeneficiaireNonAjourComponent,
    data: {
      defaultSort: 'id,asc',
    },
    resolve: {
      beneficiaire: BeneficiaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(beneficiaireRoute)],
  exports: [RouterModule],
})
export class BeneficiaireRoutingModule {}

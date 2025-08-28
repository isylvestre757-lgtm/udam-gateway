import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { BeneficiaireComponent } from '../list/beneficiaire.component';
import { BeneficiaireDetailComponent } from '../detail/beneficiaire-detail.component';
import { BeneficiaireUpdateComponent } from '../update/beneficiaire-update.component';
import { BeneficiaireRoutingResolveService } from './beneficiaire-routing-resolve.service';
import { AdhesionRoutingResolveService } from 'app/entities/adhesion/route/adhesion-routing-resolve.service';
import { BeneficiaireDetailCouponGarantiComponent } from 'app/entities/beneficiaire/detailCouponGaranti/beneficiaire-detail.component';
import { BeneficiaireDetailCarteBeneficiaireComponent } from 'app/entities/beneficiaire/detailCarteBeneficiaire/beneficiaire-detail.component';
import { BeneficiaireListComponent } from 'app/entities/beneficiaire/listBen/beneficiaireList.component';
import { ListCarteBeneficiaireComponent } from 'app/entities/beneficiaire/listCarteBeneficiaire/beneficiaire-detail.component';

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
    path: 'carte',
    component: ListCarteBeneficiaireComponent,

    resolve: {
      beneficiaire: BeneficiaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },

  {
    path: ':idList',
    component: BeneficiaireListComponent,
    data: {
      defaultSort: 'id,asc',
    },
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
    path: ':idGroupe/groupe',
    component: BeneficiaireComponent,
    data: {
      defaultSort: 'id,asc',
    },
    resolve: {
      beneficiaire: BeneficiaireRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':idGroupe/new',
    component: BeneficiaireUpdateComponent,
    resolve: {
      beneficiaire: BeneficiaireRoutingResolveService,
      // adhesion: AdhesionRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: BeneficiaireUpdateComponent,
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

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { CouponGarantieComponent } from '../list/coupon-garantie.component';
import { CouponGarantieDetailComponent } from '../detail/coupon-garantie-detail.component';
import { CouponGarantieUpdateComponent } from '../update/coupon-garantie-update.component';
import { CouponGarantieRoutingResolveService } from './coupon-garantie-routing-resolve.service';

const couponGarantieRoute: Routes = [
  {
    path: '',
    component: CouponGarantieComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: CouponGarantieDetailComponent,
    resolve: {
      couponGarantie: CouponGarantieRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: CouponGarantieUpdateComponent,
    resolve: {
      couponGarantie: CouponGarantieRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: CouponGarantieUpdateComponent,
    resolve: {
      couponGarantie: CouponGarantieRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(couponGarantieRoute)],
  exports: [RouterModule],
})
export class CouponGarantieRoutingModule {}

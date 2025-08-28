import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { CouponGarantieComponent } from './list/coupon-garantie.component';
import { CouponGarantieDetailComponent } from './detail/coupon-garantie-detail.component';
import { CouponGarantieUpdateComponent } from './update/coupon-garantie-update.component';
import { CouponGarantieDeleteDialogComponent } from './delete/coupon-garantie-delete-dialog.component';
import { CouponGarantieRoutingModule } from './route/coupon-garantie-routing.module';

@NgModule({
  imports: [SharedModule, CouponGarantieRoutingModule],
  declarations: [
    CouponGarantieComponent,
    CouponGarantieDetailComponent,
    CouponGarantieUpdateComponent,
    CouponGarantieDeleteDialogComponent,
  ],
  entryComponents: [CouponGarantieDeleteDialogComponent],
})
export class CouponGarantieModule {}

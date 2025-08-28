import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ICouponGarantie } from '../coupon-garantie.model';
import { CouponGarantieService } from '../service/coupon-garantie.service';

@Component({
  templateUrl: './coupon-garantie-delete-dialog.component.html',
})
export class CouponGarantieDeleteDialogComponent {
  couponGarantie?: ICouponGarantie;

  constructor(protected couponGarantieService: CouponGarantieService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.couponGarantieService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

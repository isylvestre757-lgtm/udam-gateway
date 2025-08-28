import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ICouponGarantie } from '../coupon-garantie.model';

@Component({
  selector: 'jhi-coupon-garantie-detail',
  templateUrl: './coupon-garantie-detail.component.html',
})
export class CouponGarantieDetailComponent implements OnInit {
  couponGarantie: ICouponGarantie | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ couponGarantie }) => {
      this.couponGarantie = couponGarantie;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

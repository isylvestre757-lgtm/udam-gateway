import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ICouponGarantie, CouponGarantie } from '../coupon-garantie.model';
import { CouponGarantieService } from '../service/coupon-garantie.service';

@Injectable({ providedIn: 'root' })
export class CouponGarantieRoutingResolveService implements Resolve<ICouponGarantie> {
  constructor(protected service: CouponGarantieService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ICouponGarantie> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((couponGarantie: HttpResponse<CouponGarantie>) => {
          if (couponGarantie.body) {
            return of(couponGarantie.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new CouponGarantie());
  }
}

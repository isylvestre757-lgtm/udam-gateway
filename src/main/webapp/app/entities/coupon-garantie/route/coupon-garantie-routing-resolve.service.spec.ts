jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { ICouponGarantie, CouponGarantie } from '../coupon-garantie.model';
import { CouponGarantieService } from '../service/coupon-garantie.service';

import { CouponGarantieRoutingResolveService } from './coupon-garantie-routing-resolve.service';

describe('Service Tests', () => {
  describe('CouponGarantie routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: CouponGarantieRoutingResolveService;
    let service: CouponGarantieService;
    let resultCouponGarantie: ICouponGarantie | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(CouponGarantieRoutingResolveService);
      service = TestBed.inject(CouponGarantieService);
      resultCouponGarantie = undefined;
    });

    describe('resolve', () => {
      it('should return ICouponGarantie returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultCouponGarantie = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultCouponGarantie).toEqual({ id: 123 });
      });

      it('should return new ICouponGarantie if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultCouponGarantie = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultCouponGarantie).toEqual(new CouponGarantie());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultCouponGarantie = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultCouponGarantie).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

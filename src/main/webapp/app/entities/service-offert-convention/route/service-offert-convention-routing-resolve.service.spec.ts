jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { IServiceOffertConvention, ServiceOffertConvention } from '../service-offert-convention.model';
import { ServiceOffertConventionService } from '../service/service-offert-convention.service';

import { ServiceOffertConventionRoutingResolveService } from './service-offert-convention-routing-resolve.service';

describe('Service Tests', () => {
  describe('ServiceOffertConvention routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: ServiceOffertConventionRoutingResolveService;
    let service: ServiceOffertConventionService;
    let resultServiceOffertConvention: IServiceOffertConvention | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(ServiceOffertConventionRoutingResolveService);
      service = TestBed.inject(ServiceOffertConventionService);
      resultServiceOffertConvention = undefined;
    });

    describe('resolve', () => {
      it('should return IServiceOffertConvention returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultServiceOffertConvention = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultServiceOffertConvention).toEqual({ id: 123 });
      });

      it('should return new IServiceOffertConvention if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultServiceOffertConvention = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultServiceOffertConvention).toEqual(new ServiceOffertConvention());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultServiceOffertConvention = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultServiceOffertConvention).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

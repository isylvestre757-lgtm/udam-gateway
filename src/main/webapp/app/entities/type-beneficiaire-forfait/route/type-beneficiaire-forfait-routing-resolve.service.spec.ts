jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { IPaquetSoinServiceOffert, PaquetSoinServiceOffert } from '../paquet-soin-service-offert.model';
import { PaquetSoinServiceOffertService } from '../service/paquet-soin-service-offert.service';

import { PaquetSoinServiceOffertRoutingResolveService } from './paquet-soin-service-offert-routing-resolve.service';

describe('Service Tests', () => {
  describe('PaquetSoinServiceOffert routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: PaquetSoinServiceOffertRoutingResolveService;
    let service: PaquetSoinServiceOffertService;
    let resultPaquetSoinServiceOffert: IPaquetSoinServiceOffert | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(PaquetSoinServiceOffertRoutingResolveService);
      service = TestBed.inject(PaquetSoinServiceOffertService);
      resultPaquetSoinServiceOffert = undefined;
    });

    describe('resolve', () => {
      it('should return IPaquetSoinServiceOffert returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPaquetSoinServiceOffert = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultPaquetSoinServiceOffert).toEqual({ id: 123 });
      });

      it('should return new IPaquetSoinServiceOffert if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPaquetSoinServiceOffert = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultPaquetSoinServiceOffert).toEqual(new PaquetSoinServiceOffert());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPaquetSoinServiceOffert = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultPaquetSoinServiceOffert).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

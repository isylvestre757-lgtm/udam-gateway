jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { IPaquetSoin, PaquetSoin } from '../paquet-soin.model';
import { PaquetSoinService } from '../service/paquet-soin.service';

import { PaquetSoinRoutingResolveService } from './paquet-soin-routing-resolve.service';

describe('Service Tests', () => {
  describe('PaquetSoin routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: PaquetSoinRoutingResolveService;
    let service: PaquetSoinService;
    let resultPaquetSoin: IPaquetSoin | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(PaquetSoinRoutingResolveService);
      service = TestBed.inject(PaquetSoinService);
      resultPaquetSoin = undefined;
    });

    describe('resolve', () => {
      it('should return IPaquetSoin returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPaquetSoin = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultPaquetSoin).toEqual({ id: 123 });
      });

      it('should return new IPaquetSoin if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPaquetSoin = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultPaquetSoin).toEqual(new PaquetSoin());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPaquetSoin = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultPaquetSoin).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

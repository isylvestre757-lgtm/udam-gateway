jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { IPrestataireSoin, PrestataireSoin } from '../prestataire-soin.model';
import { PrestataireSoinService } from '../service/prestataire-soin.service';

import { PrestataireSoinRoutingResolveService } from './prestataire-soin-routing-resolve.service';

describe('Service Tests', () => {
  describe('PrestataireSoin routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: PrestataireSoinRoutingResolveService;
    let service: PrestataireSoinService;
    let resultPrestataireSoin: IPrestataireSoin | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(PrestataireSoinRoutingResolveService);
      service = TestBed.inject(PrestataireSoinService);
      resultPrestataireSoin = undefined;
    });

    describe('resolve', () => {
      it('should return IPrestataireSoin returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPrestataireSoin = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultPrestataireSoin).toEqual({ id: 123 });
      });

      it('should return new IPrestataireSoin if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPrestataireSoin = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultPrestataireSoin).toEqual(new PrestataireSoin());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPrestataireSoin = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultPrestataireSoin).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { IBonPharmacie, BonPharmacie } from '../bon-pharmacie.model';
import { BonPharmacieService } from '../service/bon-pharmacie.service';

import { BonPharmacieRoutingResolveService } from './bon-pharmacie-routing-resolve.service';

describe('Service Tests', () => {
  describe('BonPharmacie routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: BonPharmacieRoutingResolveService;
    let service: BonPharmacieService;
    let resultBonPharmacie: IBonPharmacie | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(BonPharmacieRoutingResolveService);
      service = TestBed.inject(BonPharmacieService);
      resultBonPharmacie = undefined;
    });

    describe('resolve', () => {
      it('should return IBonPharmacie returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultBonPharmacie = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultBonPharmacie).toEqual({ id: 123 });
      });

      it('should return new IBonPharmacie if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultBonPharmacie = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultBonPharmacie).toEqual(new BonPharmacie());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultBonPharmacie = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultBonPharmacie).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

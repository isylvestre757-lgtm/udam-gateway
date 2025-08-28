jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { IMedicamentRupture, MedicamentRupture } from '../medicament-rupture.model';
import { MedicamentRuptureService } from '../service/medicament-rupture.service';

import { MedicamentRuptureRoutingResolveService } from './medicament-rupture-routing-resolve.service';

describe('Service Tests', () => {
  describe('MedicamentRupture routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: MedicamentRuptureRoutingResolveService;
    let service: MedicamentRuptureService;
    let resultMedicamentRupture: IMedicamentRupture | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(MedicamentRuptureRoutingResolveService);
      service = TestBed.inject(MedicamentRuptureService);
      resultMedicamentRupture = undefined;
    });

    describe('resolve', () => {
      it('should return IMedicamentRupture returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultMedicamentRupture = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultMedicamentRupture).toEqual({ id: 123 });
      });

      it('should return new IMedicamentRupture if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultMedicamentRupture = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultMedicamentRupture).toEqual(new MedicamentRupture());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultMedicamentRupture = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultMedicamentRupture).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

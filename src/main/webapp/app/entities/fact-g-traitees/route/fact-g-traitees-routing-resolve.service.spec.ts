jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { IFactGTraitees, FactGTraitees } from '../fact-g-traitees.model';
import { FactGTraiteesService } from '../service/fact-g-traitees.service';

import { FactGTraiteesRoutingResolveService } from './fact-g-traitees-routing-resolve.service';

describe('Service Tests', () => {
  describe('FactGTraitees routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: FactGTraiteesRoutingResolveService;
    let service: FactGTraiteesService;
    let resultFactGTraitees: IFactGTraitees | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(FactGTraiteesRoutingResolveService);
      service = TestBed.inject(FactGTraiteesService);
      resultFactGTraitees = undefined;
    });

    describe('resolve', () => {
      it('should return IFactGTraitees returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultFactGTraitees = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultFactGTraitees).toEqual({ id: 123 });
      });

      it('should return new IFactGTraitees if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultFactGTraitees = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultFactGTraitees).toEqual(new FactGTraitees());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultFactGTraitees = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultFactGTraitees).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { IMutuelle, Mutuelle } from '../mutuelle.model';
import { MutuelleService } from '../service/mutuelle.service';

import { MutuelleRoutingResolveService } from './mutuelle-routing-resolve.service';

describe('Service Tests', () => {
  describe('Mutuelle routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: MutuelleRoutingResolveService;
    let service: MutuelleService;
    let resultMutuelle: IMutuelle | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(MutuelleRoutingResolveService);
      service = TestBed.inject(MutuelleService);
      resultMutuelle = undefined;
    });

    describe('resolve', () => {
      it('should return IMutuelle returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultMutuelle = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultMutuelle).toEqual({ id: 123 });
      });

      it('should return new IMutuelle if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultMutuelle = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultMutuelle).toEqual(new Mutuelle());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultMutuelle = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultMutuelle).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

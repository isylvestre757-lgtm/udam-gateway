jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { INatureOperation, NatureOperation } from '../nature-operation.model';
import { NatureOperationService } from '../service/nature-operation.service';

import { NatureOperationRoutingResolveService } from './nature-operation-routing-resolve.service';

describe('Service Tests', () => {
  describe('NatureOperation routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: NatureOperationRoutingResolveService;
    let service: NatureOperationService;
    let resultNatureOperation: INatureOperation | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(NatureOperationRoutingResolveService);
      service = TestBed.inject(NatureOperationService);
      resultNatureOperation = undefined;
    });

    describe('resolve', () => {
      it('should return INatureOperation returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultNatureOperation = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultNatureOperation).toEqual({ id: 123 });
      });

      it('should return new INatureOperation if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultNatureOperation = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultNatureOperation).toEqual(new NatureOperation());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultNatureOperation = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultNatureOperation).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

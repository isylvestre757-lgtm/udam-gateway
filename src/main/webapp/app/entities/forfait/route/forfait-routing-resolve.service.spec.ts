jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { IForfait, Forfait } from '../forfait.model';
import { ForfaitService } from '../service/forfait.service';

import { ForfaitRoutingResolveService } from './forfait-routing-resolve.service';

describe('Service Tests', () => {
  describe('Forfait routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: ForfaitRoutingResolveService;
    let service: ForfaitService;
    let resultForfait: IForfait | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(ForfaitRoutingResolveService);
      service = TestBed.inject(ForfaitService);
      resultForfait = undefined;
    });

    describe('resolve', () => {
      it('should return IForfait returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultForfait = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultForfait).toEqual({ id: 123 });
      });

      it('should return new IForfait if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultForfait = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultForfait).toEqual(new Forfait());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultForfait = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultForfait).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

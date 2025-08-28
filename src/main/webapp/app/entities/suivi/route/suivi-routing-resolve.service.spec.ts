jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { ISuivi, Suivi } from '../suivi.model';
import { SuiviService } from '../service/suivi.service';

import { SuiviRoutingResolveService } from './suivi-routing-resolve.service';

describe('Service Tests', () => {
  describe('Suivi routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: SuiviRoutingResolveService;
    let service: SuiviService;
    let resultSuivi: ISuivi | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(SuiviRoutingResolveService);
      service = TestBed.inject(SuiviService);
      resultSuivi = undefined;
    });

    describe('resolve', () => {
      it('should return ISuivi returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultSuivi = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultSuivi).toEqual({ id: 123 });
      });

      it('should return new ISuivi if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultSuivi = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultSuivi).toEqual(new Suivi());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultSuivi = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultSuivi).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { IExclusionPrestation, ExclusionPrestation } from '../exclusion-prestation.model';
import { ExclusionPrestationService } from '../service/exclusion-prestation.service';

import { ExclusionPrestationRoutingResolveService } from './exclusion-prestation-routing-resolve.service';

describe('Service Tests', () => {
  describe('ExclusionPrestation routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: ExclusionPrestationRoutingResolveService;
    let service: ExclusionPrestationService;
    let resultExclusionPrestation: IExclusionPrestation | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(ExclusionPrestationRoutingResolveService);
      service = TestBed.inject(ExclusionPrestationService);
      resultExclusionPrestation = undefined;
    });

    describe('resolve', () => {
      it('should return IExclusionPrestation returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultExclusionPrestation = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultExclusionPrestation).toEqual({ id: 123 });
      });

      it('should return new IExclusionPrestation if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultExclusionPrestation = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultExclusionPrestation).toEqual(new ExclusionPrestation());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultExclusionPrestation = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultExclusionPrestation).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

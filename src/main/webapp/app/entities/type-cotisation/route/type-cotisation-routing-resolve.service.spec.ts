jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { ITypeCotisation, TypeCotisation } from '../type-cotisation.model';
import { TypeCotisationService } from '../service/type-cotisation.service';

import { TypeCotisationRoutingResolveService } from './type-cotisation-routing-resolve.service';

describe('Service Tests', () => {
  describe('TypeCotisation routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: TypeCotisationRoutingResolveService;
    let service: TypeCotisationService;
    let resultTypeCotisation: ITypeCotisation | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(TypeCotisationRoutingResolveService);
      service = TestBed.inject(TypeCotisationService);
      resultTypeCotisation = undefined;
    });

    describe('resolve', () => {
      it('should return ITypeCotisation returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTypeCotisation = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTypeCotisation).toEqual({ id: 123 });
      });

      it('should return new ITypeCotisation if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTypeCotisation = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultTypeCotisation).toEqual(new TypeCotisation());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTypeCotisation = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTypeCotisation).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

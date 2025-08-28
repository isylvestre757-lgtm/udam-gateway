jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { ITypeTraitement, TypeTraitement } from '../type-traitement.model';
import { TypeTraitementService } from '../service/type-traitement.service';

import { TypeTraitementRoutingResolveService } from './type-traitement-routing-resolve.service';

describe('Service Tests', () => {
  describe('TypeTraitement routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: TypeTraitementRoutingResolveService;
    let service: TypeTraitementService;
    let resultTypeTraitement: ITypeTraitement | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(TypeTraitementRoutingResolveService);
      service = TestBed.inject(TypeTraitementService);
      resultTypeTraitement = undefined;
    });

    describe('resolve', () => {
      it('should return ITypeTraitement returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTypeTraitement = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTypeTraitement).toEqual({ id: 123 });
      });

      it('should return new ITypeTraitement if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTypeTraitement = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultTypeTraitement).toEqual(new TypeTraitement());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTypeTraitement = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTypeTraitement).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

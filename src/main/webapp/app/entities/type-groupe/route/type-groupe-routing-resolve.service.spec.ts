jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { ITypeGroupe, TypeGroupe } from '../type-groupe.model';
import { TypeGroupeService } from '../service/type-groupe.service';

import { TypeGroupeRoutingResolveService } from './type-groupe-routing-resolve.service';

describe('Service Tests', () => {
  describe('TypeGroupe routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: TypeGroupeRoutingResolveService;
    let service: TypeGroupeService;
    let resultTypeGroupe: ITypeGroupe | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(TypeGroupeRoutingResolveService);
      service = TestBed.inject(TypeGroupeService);
      resultTypeGroupe = undefined;
    });

    describe('resolve', () => {
      it('should return ITypeGroupe returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTypeGroupe = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTypeGroupe).toEqual({ id: 123 });
      });

      it('should return new ITypeGroupe if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTypeGroupe = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultTypeGroupe).toEqual(new TypeGroupe());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTypeGroupe = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTypeGroupe).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

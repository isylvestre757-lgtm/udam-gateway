jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { IPharmacie, Pharmacie } from '../pharmacie.model';
import { PharmacieService } from '../service/pharmacie.service';

import { PharmacieRoutingResolveService } from './pharmacie-routing-resolve.service';

describe('Service Tests', () => {
  describe('Pharmacie routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: PharmacieRoutingResolveService;
    let service: PharmacieService;
    let resultPharmacie: IPharmacie | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(PharmacieRoutingResolveService);
      service = TestBed.inject(PharmacieService);
      resultPharmacie = undefined;
    });

    describe('resolve', () => {
      it('should return IPharmacie returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPharmacie = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultPharmacie).toEqual({ id: 123 });
      });

      it('should return new IPharmacie if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPharmacie = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultPharmacie).toEqual(new Pharmacie());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPharmacie = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultPharmacie).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

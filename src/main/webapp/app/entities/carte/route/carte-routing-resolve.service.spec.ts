jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { ICarte, Carte } from '../carte.model';
import { CarteService } from '../service/carte.service';

import { CarteRoutingResolveService } from './carte-routing-resolve.service';

describe('Service Tests', () => {
  describe('Carte routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: CarteRoutingResolveService;
    let service: CarteService;
    let resultCarte: ICarte | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(CarteRoutingResolveService);
      service = TestBed.inject(CarteService);
      resultCarte = undefined;
    });

    describe('resolve', () => {
      it('should return ICarte returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultCarte = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultCarte).toEqual({ id: 123 });
      });

      it('should return new ICarte if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultCarte = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultCarte).toEqual(new Carte());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultCarte = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultCarte).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

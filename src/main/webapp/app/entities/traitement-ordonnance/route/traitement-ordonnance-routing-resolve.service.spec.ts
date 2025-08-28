jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { ITraitementOrdonnance, TraitementOrdonnance } from '../traitement-ordonnance.model';
import { TraitementOrdonnanceService } from '../service/traitement-ordonnance.service';

import { TraitementOrdonnanceRoutingResolveService } from './traitement-ordonnance-routing-resolve.service';

describe('Service Tests', () => {
  describe('TraitementOrdonnance routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: TraitementOrdonnanceRoutingResolveService;
    let service: TraitementOrdonnanceService;
    let resultTraitementOrdonnance: ITraitementOrdonnance | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(TraitementOrdonnanceRoutingResolveService);
      service = TestBed.inject(TraitementOrdonnanceService);
      resultTraitementOrdonnance = undefined;
    });

    describe('resolve', () => {
      it('should return ITraitementOrdonnance returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTraitementOrdonnance = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTraitementOrdonnance).toEqual({ id: 123 });
      });

      it('should return new ITraitementOrdonnance if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTraitementOrdonnance = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultTraitementOrdonnance).toEqual(new TraitementOrdonnance());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTraitementOrdonnance = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTraitementOrdonnance).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

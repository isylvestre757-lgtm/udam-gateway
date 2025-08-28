jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { TraitementFactGService } from '../service/traitement-fact-g.service';

import { TraitementFactGRoutingResolveService } from './traitement-fact-g-routing-resolve.service';
import { IFactureGlobale, FactureGlobale } from '../../../shared/model/facture-globale.model';

describe('Service Tests', () => {
  describe('TraitementFactG routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: TraitementFactGRoutingResolveService;
    let service: TraitementFactGService;
    let resultTraitementFactG: IFactureGlobale | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(TraitementFactGRoutingResolveService);
      service = TestBed.inject(TraitementFactGService);
      resultTraitementFactG = undefined;
    });

    describe('resolve', () => {
      it('should return ITraitementFactG returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTraitementFactG = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTraitementFactG).toEqual({ id: 123 });
      });

      it('should return new ITraitementFactG if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTraitementFactG = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultTraitementFactG).toEqual(new FactureGlobale());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTraitementFactG = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTraitementFactG).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

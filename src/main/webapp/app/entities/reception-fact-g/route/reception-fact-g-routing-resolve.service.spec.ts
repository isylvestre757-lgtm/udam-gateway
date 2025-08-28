jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { ReceptionFactGService } from '../service/reception-fact-g.service';

import { ReceptionFactGRoutingResolveService } from './reception-fact-g-routing-resolve.service';
import { FactureGlobale, IFactureGlobale } from '../../../shared/model/facture-globale.model';

describe('Service Tests', () => {
  describe('ReceptionFactG routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: ReceptionFactGRoutingResolveService;
    let service: ReceptionFactGService;
    let resultReceptionFactG: IFactureGlobale | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(ReceptionFactGRoutingResolveService);
      service = TestBed.inject(ReceptionFactGService);
      resultReceptionFactG = undefined;
    });

    describe('resolve', () => {
      it('should return IFactureGlobale returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultReceptionFactG = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultReceptionFactG).toEqual({ id: 123 });
      });

      it('should return new IFactureGlobale if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultReceptionFactG = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultReceptionFactG).toEqual(new FactureGlobale());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultReceptionFactG = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultReceptionFactG).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { IHistorique, Historique } from '../historique.model';
import { HistoriqueService } from '../service/historique.service';

import { HistoriqueRoutingResolveService } from './historique-routing-resolve.service';

describe('Service Tests', () => {
  describe('Historique routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: HistoriqueRoutingResolveService;
    let service: HistoriqueService;
    let resultHistorique: IHistorique | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(HistoriqueRoutingResolveService);
      service = TestBed.inject(HistoriqueService);
      resultHistorique = undefined;
    });

    describe('resolve', () => {
      it('should return IHistorique returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultHistorique = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultHistorique).toEqual({ id: 123 });
      });

      it('should return new IHistorique if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultHistorique = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultHistorique).toEqual(new Historique());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultHistorique = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultHistorique).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

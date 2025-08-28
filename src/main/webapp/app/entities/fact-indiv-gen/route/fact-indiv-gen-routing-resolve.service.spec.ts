jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { FactIndivGenService } from '../service/fact-indiv-gen.service';

import { FactIndivGenRoutingResolveService } from './fact-indiv-gen-routing-resolve.service';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { FactureIndividuel } from '../../../shared/model/facture-individuel.model';

describe('Service Tests', () => {
  describe('FactIndivGen routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: FactIndivGenRoutingResolveService;
    let service: FactIndivGenService;
    let resultFactIndivGen: IFactureIndividuel | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(FactIndivGenRoutingResolveService);
      service = TestBed.inject(FactIndivGenService);
      resultFactIndivGen = undefined;
    });

    describe('resolve', () => {
      it('should return IFactIndivGen returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultFactIndivGen = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultFactIndivGen).toEqual({ id: 123 });
      });

      it('should return new IFactIndivGen if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultFactIndivGen = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultFactIndivGen).toEqual(new FactureIndividuel());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultFactIndivGen = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultFactIndivGen).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { ITransfert, Transfert } from '../transfert.model';
import { TransfertService } from '../service/transfert.service';

import { TransfertRoutingResolveService } from './transfert-routing-resolve.service';

describe('Service Tests', () => {
  describe('Transfert routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: TransfertRoutingResolveService;
    let service: TransfertService;
    let resultTransfert: ITransfert | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(TransfertRoutingResolveService);
      service = TestBed.inject(TransfertService);
      resultTransfert = undefined;
    });

    describe('resolve', () => {
      it('should return ITransfert returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTransfert = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTransfert).toEqual({ id: 123 });
      });

      it('should return new ITransfert if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTransfert = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultTransfert).toEqual(new Transfert());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTransfert = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTransfert).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

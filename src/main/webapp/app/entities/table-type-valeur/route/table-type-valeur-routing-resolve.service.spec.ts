jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { ITableTypeValeur, TableTypeValeur } from '../table-type-valeur.model';
import { TableTypeValeurService } from '../service/table-type-valeur.service';

import { TableTypeValeurRoutingResolveService } from './table-type-valeur-routing-resolve.service';

describe('Service Tests', () => {
  describe('TableTypeValeur routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: TableTypeValeurRoutingResolveService;
    let service: TableTypeValeurService;
    let resultTableTypeValeur: ITableTypeValeur | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(TableTypeValeurRoutingResolveService);
      service = TestBed.inject(TableTypeValeurService);
      resultTableTypeValeur = undefined;
    });

    describe('resolve', () => {
      it('should return ITableTypeValeur returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTableTypeValeur = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTableTypeValeur).toEqual({ id: 123 });
      });

      it('should return new ITableTypeValeur if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTableTypeValeur = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultTableTypeValeur).toEqual(new TableTypeValeur());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTableTypeValeur = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTableTypeValeur).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

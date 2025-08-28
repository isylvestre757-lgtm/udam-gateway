jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { IJournal, Journal } from '../journal.model';
import { JournalService } from '../service/journal.service';

import { JournalRoutingResolveService } from './journal-routing-resolve.service';

describe('Service Tests', () => {
  describe('Journal routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: JournalRoutingResolveService;
    let service: JournalService;
    let resultJournal: IJournal | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(JournalRoutingResolveService);
      service = TestBed.inject(JournalService);
      resultJournal = undefined;
    });

    describe('resolve', () => {
      it('should return IJournal returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultJournal = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultJournal).toEqual({ id: 123 });
      });

      it('should return new IJournal if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultJournal = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultJournal).toEqual(new Journal());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultJournal = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultJournal).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

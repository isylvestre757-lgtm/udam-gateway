jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { ITarificationForfaitaire, TarificationForfaitaire } from '../tarification-forfaitaire.model';
import { TarificationForfaitaireService } from '../service/tarification-forfaitaire.service';

import { TarificationForfaitaireRoutingResolveService } from './tarification-forfaitaire-routing-resolve.service';

describe('Service Tests', () => {
  describe('TarificationForfaitaire routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: TarificationForfaitaireRoutingResolveService;
    let service: TarificationForfaitaireService;
    let resultTarificationForfaitaire: ITarificationForfaitaire | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(TarificationForfaitaireRoutingResolveService);
      service = TestBed.inject(TarificationForfaitaireService);
      resultTarificationForfaitaire = undefined;
    });

    describe('resolve', () => {
      it('should return ITarificationForfaitaire returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTarificationForfaitaire = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTarificationForfaitaire).toEqual({ id: 123 });
      });

      it('should return new ITarificationForfaitaire if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTarificationForfaitaire = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultTarificationForfaitaire).toEqual(new TarificationForfaitaire());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTarificationForfaitaire = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTarificationForfaitaire).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

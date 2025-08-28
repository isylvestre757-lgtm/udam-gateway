jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { ITypeBeneficiaire, TypeBeneficiaire } from '../type-beneficiaire.model';
import { TypeBeneficiaireService } from '../service/type-beneficiaire.service';

import { TypeBeneficiaireRoutingResolveService } from './type-beneficiaire-routing-resolve.service';

describe('Service Tests', () => {
  describe('TypeBeneficiaire routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: TypeBeneficiaireRoutingResolveService;
    let service: TypeBeneficiaireService;
    let resultTypeBeneficiaire: ITypeBeneficiaire | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(TypeBeneficiaireRoutingResolveService);
      service = TestBed.inject(TypeBeneficiaireService);
      resultTypeBeneficiaire = undefined;
    });

    describe('resolve', () => {
      it('should return ITypeBeneficiaire returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTypeBeneficiaire = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTypeBeneficiaire).toEqual({ id: 123 });
      });

      it('should return new ITypeBeneficiaire if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTypeBeneficiaire = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultTypeBeneficiaire).toEqual(new TypeBeneficiaire());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultTypeBeneficiaire = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultTypeBeneficiaire).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

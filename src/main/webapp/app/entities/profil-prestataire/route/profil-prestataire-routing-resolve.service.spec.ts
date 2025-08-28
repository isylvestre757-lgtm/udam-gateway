jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';

import { IProfilPrestataire, ProfilPrestataire } from '../profil-prestataire.model';
import { ProfilPrestataireService } from '../service/profil-prestataire.service';

import { ProfilPrestataireRoutingResolveService } from './profil-prestataire-routing-resolve.service';

describe('Service Tests', () => {
  describe('ProfilPrestataire routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: ProfilPrestataireRoutingResolveService;
    let service: ProfilPrestataireService;
    let resultProfilPrestataire: IProfilPrestataire | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(ProfilPrestataireRoutingResolveService);
      service = TestBed.inject(ProfilPrestataireService);
      resultProfilPrestataire = undefined;
    });

    describe('resolve', () => {
      it('should return IProfilPrestataire returned by find', () => {
        // GIVEN
        service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultProfilPrestataire = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultProfilPrestataire).toEqual({ id: 123 });
      });

      it('should return new IProfilPrestataire if id is not provided', () => {
        // GIVEN
        service.find = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultProfilPrestataire = result;
        });

        // THEN
        expect(service.find).not.toBeCalled();
        expect(resultProfilPrestataire).toEqual(new ProfilPrestataire());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'find').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultProfilPrestataire = result;
        });

        // THEN
        expect(service.find).toBeCalledWith(123);
        expect(resultProfilPrestataire).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

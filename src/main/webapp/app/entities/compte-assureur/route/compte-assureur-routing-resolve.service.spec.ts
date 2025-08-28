jest.mock('@angular/router');

import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { of } from 'rxjs';
import { CompteAssureurRoutingResolveService } from './compte-assureur-routing-resolve.service';
import { CompteAssureurService } from '../service/compte-assureur.service';
import { IPersonne, Personne } from 'app/shared/model/personne.model';

describe('Service Tests', () => {
  describe('Employe routing resolve service', () => {
    let mockRouter: Router;
    let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
    let routingResolveService: CompteAssureurRoutingResolveService;
    let service: CompteAssureurService;
    let resultPersonne: IPersonne | undefined;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        providers: [Router, ActivatedRouteSnapshot],
      });
      mockRouter = TestBed.inject(Router);
      mockActivatedRouteSnapshot = TestBed.inject(ActivatedRouteSnapshot);
      routingResolveService = TestBed.inject(CompteAssureurRoutingResolveService);
      service = TestBed.inject(CompteAssureurService);
      resultPersonne = undefined;
    });

    describe('resolve', () => {
      it('should return IExclusionService returned by find', () => {
        // GIVEN
        service.findStructure = jest.fn(id => of(new HttpResponse({ body: { id } })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPersonne = result;
        });

        // THEN
        expect(service.findStructure).toBeCalledWith(123);
        expect(resultPersonne).toEqual({ id: 123 });
      });

      it('should return new IExclusionService if id is not provided', () => {
        // GIVEN
        service.findStructure = jest.fn();
        mockActivatedRouteSnapshot.params = {};

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPersonne = result;
        });

        // THEN
        expect(service.findStructure).not.toBeCalled();
        expect(resultPersonne).toEqual(new Personne());
      });

      it('should route to 404 page if data not found in server', () => {
        // GIVEN
        spyOn(service, 'findStructure').and.returnValue(of(new HttpResponse({ body: null })));
        mockActivatedRouteSnapshot.params = { id: 123 };

        // WHEN
        routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
          resultPersonne = result;
        });

        // THEN
        expect(service.findStructure).toBeCalledWith(123);
        expect(resultPersonne).toEqual(undefined);
        expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
      });
    });
  });
});

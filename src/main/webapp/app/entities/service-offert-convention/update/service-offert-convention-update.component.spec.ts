jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { ServiceOffertConventionService } from '../service/service-offert-convention.service';
import { IServiceOffertConvention, ServiceOffertConvention } from '../service-offert-convention.model';
import { IConvention } from 'app/entities/convention/convention.model';
import { ConventionService } from 'app/entities/convention/service/convention.service';
import { IPaquetSoinServiceOffert } from 'app/entities/paquet-soin-service-offert/paquet-soin-service-offert.model';
import { PaquetSoinServiceOffertService } from 'app/entities/paquet-soin-service-offert/service/paquet-soin-service-offert.service';

import { ServiceOffertConventionUpdateComponent } from './service-offert-convention-update.component';

describe('Component Tests', () => {
  describe('ServiceOffertConvention Management Update Component', () => {
    let comp: ServiceOffertConventionUpdateComponent;
    let fixture: ComponentFixture<ServiceOffertConventionUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let serviceOffertConventionService: ServiceOffertConventionService;
    let conventionService: ConventionService;
    let paquetSoinServiceOffertService: PaquetSoinServiceOffertService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [ServiceOffertConventionUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(ServiceOffertConventionUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(ServiceOffertConventionUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      serviceOffertConventionService = TestBed.inject(ServiceOffertConventionService);
      conventionService = TestBed.inject(ConventionService);
      paquetSoinServiceOffertService = TestBed.inject(PaquetSoinServiceOffertService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call Convention query and add missing value', () => {
        const serviceOffertConvention: IServiceOffertConvention = { id: 456 };
        const convention: IConvention = { id: 36065 };
        serviceOffertConvention.convention = convention;

        const conventionCollection: IConvention[] = [{ id: 90506 }];
        spyOn(conventionService, 'query').and.returnValue(of(new HttpResponse({ body: conventionCollection })));
        const additionalConventions = [convention];
        const expectedCollection: IConvention[] = [...additionalConventions, ...conventionCollection];
        spyOn(conventionService, 'addConventionToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ serviceOffertConvention });
        comp.ngOnInit();

        expect(conventionService.query).toHaveBeenCalled();
        expect(conventionService.addConventionToCollectionIfMissing).toHaveBeenCalledWith(conventionCollection, ...additionalConventions);
        expect(comp.conventionsSharedCollection).toEqual(expectedCollection);
      });

      it('Should call PaquetSoinServiceOffert query and add missing value', () => {
        const serviceOffertConvention: IServiceOffertConvention = { id: 456 };
        const paquetSoinServiceOffertId: IPaquetSoinServiceOffert = { id: 81998 };
        serviceOffertConvention.paquetSoinServiceOffertId = paquetSoinServiceOffertId;

        const paquetSoinServiceOffertCollection: IPaquetSoinServiceOffert[] = [{ id: 47417 }];
        spyOn(paquetSoinServiceOffertService, 'query').and.returnValue(of(new HttpResponse({ body: paquetSoinServiceOffertCollection })));
        const additionalPaquetSoinServiceOfferts = [paquetSoinServiceOffertId];
        const expectedCollection: IPaquetSoinServiceOffert[] = [
          ...additionalPaquetSoinServiceOfferts,
          ...paquetSoinServiceOffertCollection,
        ];
        spyOn(paquetSoinServiceOffertService, 'addPaquetSoinServiceOffertToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ serviceOffertConvention });
        comp.ngOnInit();

        expect(paquetSoinServiceOffertService.query).toHaveBeenCalled();
        expect(paquetSoinServiceOffertService.addPaquetSoinServiceOffertToCollectionIfMissing).toHaveBeenCalledWith(
          paquetSoinServiceOffertCollection,
          ...additionalPaquetSoinServiceOfferts
        );
        expect(comp.paquetSoinServiceOffertsSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const serviceOffertConvention: IServiceOffertConvention = { id: 456 };
        const convention: IConvention = { id: 86927 };
        serviceOffertConvention.convention = convention;
        const paquetSoinServiceOffertId: IPaquetSoinServiceOffert = { id: 81268 };
        serviceOffertConvention.paquetSoinServiceOffertId = paquetSoinServiceOffertId;

        activatedRoute.data = of({ serviceOffertConvention });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(serviceOffertConvention));
        expect(comp.conventionsSharedCollection).toContain(convention);
        expect(comp.paquetSoinServiceOffertsSharedCollection).toContain(paquetSoinServiceOffertId);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const serviceOffertConvention = { id: 123 };
        spyOn(serviceOffertConventionService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ serviceOffertConvention });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: serviceOffertConvention }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(serviceOffertConventionService.update).toHaveBeenCalledWith(serviceOffertConvention);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const serviceOffertConvention = new ServiceOffertConvention();
        spyOn(serviceOffertConventionService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ serviceOffertConvention });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: serviceOffertConvention }));
        saveSubject.complete();

        // THEN
        expect(serviceOffertConventionService.create).toHaveBeenCalledWith(serviceOffertConvention);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const serviceOffertConvention = { id: 123 };
        spyOn(serviceOffertConventionService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ serviceOffertConvention });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(serviceOffertConventionService.update).toHaveBeenCalledWith(serviceOffertConvention);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackConventionById', () => {
        it('Should return tracked Convention primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackConventionById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });

      describe('trackPaquetSoinServiceOffertById', () => {
        it('Should return tracked PaquetSoinServiceOffert primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackPaquetSoinServiceOffertById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { PaquetSoinServiceOffertService } from '../service/paquet-soin-service-offert.service';
import { IPaquetSoinServiceOffert, PaquetSoinServiceOffert } from '../paquet-soin-service-offert.model';
import { IPaquetSoin } from 'app/entities/paquet-soin/paquet-soin.model';
import { PaquetSoinService } from 'app/entities/paquet-soin/service/paquet-soin.service';

import { PaquetSoinServiceOffertUpdateComponent } from './paquet-soin-service-offert-update.component';

describe('Component Tests', () => {
  describe('PaquetSoinServiceOffert Management Update Component', () => {
    let comp: PaquetSoinServiceOffertUpdateComponent;
    let fixture: ComponentFixture<PaquetSoinServiceOffertUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let paquetSoinServiceOffertService: PaquetSoinServiceOffertService;
    let paquetSoinService: PaquetSoinService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [PaquetSoinServiceOffertUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(PaquetSoinServiceOffertUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(PaquetSoinServiceOffertUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      paquetSoinServiceOffertService = TestBed.inject(PaquetSoinServiceOffertService);
      paquetSoinService = TestBed.inject(PaquetSoinService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call PaquetSoin query and add missing value', () => {
        const paquetSoinServiceOffert: IPaquetSoinServiceOffert = { id: 456 };
        const paquetSoin: IPaquetSoin = { id: 9669 };
        paquetSoinServiceOffert.paquetSoin = paquetSoin;

        const paquetSoinCollection: IPaquetSoin[] = [{ id: 38397 }];
        spyOn(paquetSoinService, 'query').and.returnValue(of(new HttpResponse({ body: paquetSoinCollection })));
        const additionalPaquetSoins = [paquetSoin];
        const expectedCollection: IPaquetSoin[] = [...additionalPaquetSoins, ...paquetSoinCollection];
        spyOn(paquetSoinService, 'addPaquetSoinToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ paquetSoinServiceOffert });
        comp.ngOnInit();

        expect(paquetSoinService.query).toHaveBeenCalled();
        expect(paquetSoinService.addPaquetSoinToCollectionIfMissing).toHaveBeenCalledWith(paquetSoinCollection, ...additionalPaquetSoins);
        expect(comp.paquetSoinsSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const paquetSoinServiceOffert: IPaquetSoinServiceOffert = { id: 456 };
        const paquetSoin: IPaquetSoin = { id: 50770 };
        paquetSoinServiceOffert.paquetSoin = paquetSoin;

        activatedRoute.data = of({ paquetSoinServiceOffert });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(paquetSoinServiceOffert));
        expect(comp.paquetSoinsSharedCollection).toContain(paquetSoin);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const paquetSoinServiceOffert = { id: 123 };
        spyOn(paquetSoinServiceOffertService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ paquetSoinServiceOffert });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: paquetSoinServiceOffert }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(paquetSoinServiceOffertService.update).toHaveBeenCalledWith(paquetSoinServiceOffert);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const paquetSoinServiceOffert = new PaquetSoinServiceOffert();
        spyOn(paquetSoinServiceOffertService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ paquetSoinServiceOffert });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: paquetSoinServiceOffert }));
        saveSubject.complete();

        // THEN
        expect(paquetSoinServiceOffertService.create).toHaveBeenCalledWith(paquetSoinServiceOffert);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const paquetSoinServiceOffert = { id: 123 };
        spyOn(paquetSoinServiceOffertService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ paquetSoinServiceOffert });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(paquetSoinServiceOffertService.update).toHaveBeenCalledWith(paquetSoinServiceOffert);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackPaquetSoinById', () => {
        it('Should return tracked PaquetSoin primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackPaquetSoinById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

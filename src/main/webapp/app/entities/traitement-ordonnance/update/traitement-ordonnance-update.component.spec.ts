jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { TraitementOrdonnanceService } from '../service/traitement-ordonnance.service';
import { ITraitementOrdonnance, TraitementOrdonnance } from '../traitement-ordonnance.model';
import { ITraitement } from 'app/entities/traitement/traitement.model';
import { TraitementService } from 'app/entities/traitement/service/traitement.service';
import { IOrdonnance } from 'app/entities/ordonnance/ordonnance.model';
import { OrdonnanceService } from 'app/entities/ordonnance/service/ordonnance.service';

import { TraitementOrdonnanceUpdateComponent } from './traitement-ordonnance-update.component';

describe('Component Tests', () => {
  describe('TraitementOrdonnance Management Update Component', () => {
    let comp: TraitementOrdonnanceUpdateComponent;
    let fixture: ComponentFixture<TraitementOrdonnanceUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let traitementOrdonnanceService: TraitementOrdonnanceService;
    let traitementService: TraitementService;
    let ordonnanceService: OrdonnanceService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TraitementOrdonnanceUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(TraitementOrdonnanceUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(TraitementOrdonnanceUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      traitementOrdonnanceService = TestBed.inject(TraitementOrdonnanceService);
      traitementService = TestBed.inject(TraitementService);
      ordonnanceService = TestBed.inject(OrdonnanceService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call Traitement query and add missing value', () => {
        const traitementOrdonnance: ITraitementOrdonnance = { id: 456 };
        const traitement: ITraitement = { id: 84156 };
        traitementOrdonnance.traitement = traitement;

        const traitementCollection: ITraitement[] = [{ id: 14825 }];
        spyOn(traitementService, 'query').and.returnValue(of(new HttpResponse({ body: traitementCollection })));
        const additionalTraitements = [traitement];
        const expectedCollection: ITraitement[] = [...additionalTraitements, ...traitementCollection];
        spyOn(traitementService, 'addTraitementToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ traitementOrdonnance });
        comp.ngOnInit();

        expect(traitementService.query).toHaveBeenCalled();
        expect(traitementService.addTraitementToCollectionIfMissing).toHaveBeenCalledWith(traitementCollection, ...additionalTraitements);
        expect(comp.traitementsSharedCollection).toEqual(expectedCollection);
      });

      it('Should call Ordonnance query and add missing value', () => {
        const traitementOrdonnance: ITraitementOrdonnance = { id: 456 };
        const ordonnance: IOrdonnance = { id: 46762 };
        traitementOrdonnance.ordonnance = ordonnance;

        const ordonnanceCollection: IOrdonnance[] = [{ id: 37625 }];
        spyOn(ordonnanceService, 'query').and.returnValue(of(new HttpResponse({ body: ordonnanceCollection })));
        const additionalOrdonnances = [ordonnance];
        const expectedCollection: IOrdonnance[] = [...additionalOrdonnances, ...ordonnanceCollection];
        spyOn(ordonnanceService, 'addOrdonnanceToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ traitementOrdonnance });
        comp.ngOnInit();

        expect(ordonnanceService.query).toHaveBeenCalled();
        expect(ordonnanceService.addOrdonnanceToCollectionIfMissing).toHaveBeenCalledWith(ordonnanceCollection, ...additionalOrdonnances);
        expect(comp.ordonnancesSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const traitementOrdonnance: ITraitementOrdonnance = { id: 456 };
        const traitement: ITraitement = { id: 24640 };
        traitementOrdonnance.traitement = traitement;
        const ordonnance: IOrdonnance = { id: 13677 };
        traitementOrdonnance.ordonnance = ordonnance;

        activatedRoute.data = of({ traitementOrdonnance });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(traitementOrdonnance));
        expect(comp.traitementsSharedCollection).toContain(traitement);
        expect(comp.ordonnancesSharedCollection).toContain(ordonnance);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const traitementOrdonnance = { id: 123 };
        spyOn(traitementOrdonnanceService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ traitementOrdonnance });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: traitementOrdonnance }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(traitementOrdonnanceService.update).toHaveBeenCalledWith(traitementOrdonnance);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const traitementOrdonnance = new TraitementOrdonnance();
        spyOn(traitementOrdonnanceService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ traitementOrdonnance });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: traitementOrdonnance }));
        saveSubject.complete();

        // THEN
        expect(traitementOrdonnanceService.create).toHaveBeenCalledWith(traitementOrdonnance);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const traitementOrdonnance = { id: 123 };
        spyOn(traitementOrdonnanceService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ traitementOrdonnance });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(traitementOrdonnanceService.update).toHaveBeenCalledWith(traitementOrdonnance);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackTraitementById', () => {
        it('Should return tracked Traitement primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackTraitementById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });

      describe('trackOrdonnanceById', () => {
        it('Should return tracked Ordonnance primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackOrdonnanceById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

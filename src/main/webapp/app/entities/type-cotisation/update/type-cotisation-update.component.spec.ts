jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { TypeCotisationService } from '../service/type-cotisation.service';
import { ITypeCotisation, TypeCotisation } from '../type-cotisation.model';
import { IIntervalle } from 'app/entities/intervalle/intervalle.model';
import { IntervalleService } from 'app/entities/intervalle/service/intervalle.service';
import { IOption } from 'app/entities/option/option.model';
import { OptionService } from 'app/entities/option/service/option.service';

import { TypeCotisationUpdateComponent } from './type-cotisation-update.component';

describe('Component Tests', () => {
  describe('TypeCotisation Management Update Component', () => {
    let comp: TypeCotisationUpdateComponent;
    let fixture: ComponentFixture<TypeCotisationUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let typeCotisationService: TypeCotisationService;
    let intervalleService: IntervalleService;
    let optionService: OptionService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TypeCotisationUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(TypeCotisationUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(TypeCotisationUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      typeCotisationService = TestBed.inject(TypeCotisationService);
      intervalleService = TestBed.inject(IntervalleService);
      optionService = TestBed.inject(OptionService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call Intervalle query and add missing value', () => {
        const typeCotisation: ITypeCotisation = { id: 456 };
        const intervalle: IIntervalle = { id: 84439 };
        typeCotisation.intervalle = intervalle;

        const intervalleCollection: IIntervalle[] = [{ id: 41903 }];
        spyOn(intervalleService, 'query').and.returnValue(of(new HttpResponse({ body: intervalleCollection })));
        const additionalIntervalles = [intervalle];
        const expectedCollection: IIntervalle[] = [...additionalIntervalles, ...intervalleCollection];
        spyOn(intervalleService, 'addIntervalleToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ typeCotisation });
        comp.ngOnInit();

        expect(intervalleService.query).toHaveBeenCalled();
        expect(intervalleService.addIntervalleToCollectionIfMissing).toHaveBeenCalledWith(intervalleCollection, ...additionalIntervalles);
        expect(comp.intervallesSharedCollection).toEqual(expectedCollection);
      });

      it('Should call Option query and add missing value', () => {
        const typeCotisation: ITypeCotisation = { id: 456 };
        const option: IOption = { id: 36084 };
        typeCotisation.option = option;

        const optionCollection: IOption[] = [{ id: 13157 }];
        spyOn(optionService, 'query').and.returnValue(of(new HttpResponse({ body: optionCollection })));
        const additionalOptions = [option];
        const expectedCollection: IOption[] = [...additionalOptions, ...optionCollection];
        spyOn(optionService, 'addOptionToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ typeCotisation });
        comp.ngOnInit();

        expect(optionService.query).toHaveBeenCalled();
        expect(optionService.addOptionToCollectionIfMissing).toHaveBeenCalledWith(optionCollection, ...additionalOptions);
        expect(comp.optionsSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const typeCotisation: ITypeCotisation = { id: 456 };
        const intervalle: IIntervalle = { id: 4475 };
        typeCotisation.intervalle = intervalle;
        const option: IOption = { id: 59652 };
        typeCotisation.option = option;

        activatedRoute.data = of({ typeCotisation });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(typeCotisation));
        expect(comp.intervallesSharedCollection).toContain(intervalle);
        expect(comp.optionsSharedCollection).toContain(option);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeCotisation = { id: 123 };
        spyOn(typeCotisationService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeCotisation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: typeCotisation }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(typeCotisationService.update).toHaveBeenCalledWith(typeCotisation);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeCotisation = new TypeCotisation();
        spyOn(typeCotisationService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeCotisation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: typeCotisation }));
        saveSubject.complete();

        // THEN
        expect(typeCotisationService.create).toHaveBeenCalledWith(typeCotisation);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeCotisation = { id: 123 };
        spyOn(typeCotisationService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeCotisation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(typeCotisationService.update).toHaveBeenCalledWith(typeCotisation);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackIntervalleById', () => {
        it('Should return tracked Intervalle primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackIntervalleById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });

      describe('trackOptionById', () => {
        it('Should return tracked Option primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackOptionById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { IntervalleService } from '../service/intervalle.service';
import { IIntervalle, Intervalle } from '../intervalle.model';

import { IntervalleUpdateComponent } from './intervalle-update.component';

describe('Component Tests', () => {
  describe('Intervalle Management Update Component', () => {
    let comp: IntervalleUpdateComponent;
    let fixture: ComponentFixture<IntervalleUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let intervalleService: IntervalleService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [IntervalleUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(IntervalleUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(IntervalleUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      intervalleService = TestBed.inject(IntervalleService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const intervalle: IIntervalle = { id: 456 };

        activatedRoute.data = of({ intervalle });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(intervalle));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const intervalle = { id: 123 };
        spyOn(intervalleService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ intervalle });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: intervalle }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(intervalleService.update).toHaveBeenCalledWith(intervalle);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const intervalle = new Intervalle();
        spyOn(intervalleService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ intervalle });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: intervalle }));
        saveSubject.complete();

        // THEN
        expect(intervalleService.create).toHaveBeenCalledWith(intervalle);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const intervalle = { id: 123 };
        spyOn(intervalleService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ intervalle });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(intervalleService.update).toHaveBeenCalledWith(intervalle);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

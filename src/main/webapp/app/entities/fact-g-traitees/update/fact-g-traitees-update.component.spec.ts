jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { FactGTraiteesService } from '../service/fact-g-traitees.service';
import { IFactGTraitees, FactGTraitees } from '../fact-g-traitees.model';

import { FactGTraiteesUpdateComponent } from './fact-g-traitees-update.component';

describe('Component Tests', () => {
  describe('FactGTraitees Management Update Component', () => {
    let comp: FactGTraiteesUpdateComponent;
    let fixture: ComponentFixture<FactGTraiteesUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let factGTraiteesService: FactGTraiteesService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [FactGTraiteesUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(FactGTraiteesUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(FactGTraiteesUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      factGTraiteesService = TestBed.inject(FactGTraiteesService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const factGTraitees: IFactGTraitees = { id: 456 };

        activatedRoute.data = of({ factGTraitees });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(factGTraitees));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const factGTraitees = { id: 123 };
        spyOn(factGTraiteesService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ factGTraitees });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: factGTraitees }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(factGTraiteesService.update).toHaveBeenCalledWith(factGTraitees);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const factGTraitees = new FactGTraitees();
        spyOn(factGTraiteesService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ factGTraitees });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: factGTraitees }));
        saveSubject.complete();

        // THEN
        expect(factGTraiteesService.create).toHaveBeenCalledWith(factGTraitees);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const factGTraitees = { id: 123 };
        spyOn(factGTraiteesService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ factGTraitees });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(factGTraiteesService.update).toHaveBeenCalledWith(factGTraitees);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

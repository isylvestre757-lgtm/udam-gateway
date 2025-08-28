jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { MedicamentEligibleService } from '../service/medicament-eligible.service';
import { IMedicamentEligible, MedicamentEligible } from '../medicament-eligible.model';

import { MedicamentEligibleUpdateComponent } from './medicament-eligible-update.component';

describe('Component Tests', () => {
  describe('MedicamentEligible Management Update Component', () => {
    let comp: MedicamentEligibleUpdateComponent;
    let fixture: ComponentFixture<MedicamentEligibleUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let medicamentEligibleService: MedicamentEligibleService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [MedicamentEligibleUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(MedicamentEligibleUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(MedicamentEligibleUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      medicamentEligibleService = TestBed.inject(MedicamentEligibleService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const medicamentEligible: IMedicamentEligible = { id: 456 };

        activatedRoute.data = of({ medicamentEligible });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(medicamentEligible));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const medicamentEligible = { id: 123 };
        spyOn(medicamentEligibleService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ medicamentEligible });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: medicamentEligible }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(medicamentEligibleService.update).toHaveBeenCalledWith(medicamentEligible);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const medicamentEligible = new MedicamentEligible();
        spyOn(medicamentEligibleService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ medicamentEligible });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: medicamentEligible }));
        saveSubject.complete();

        // THEN
        expect(medicamentEligibleService.create).toHaveBeenCalledWith(medicamentEligible);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const medicamentEligible = { id: 123 };
        spyOn(medicamentEligibleService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ medicamentEligible });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(medicamentEligibleService.update).toHaveBeenCalledWith(medicamentEligible);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

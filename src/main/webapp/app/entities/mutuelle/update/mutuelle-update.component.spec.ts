jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { MutuelleService } from '../service/mutuelle.service';
import { IMutuelle, Mutuelle } from '../mutuelle.model';

import { MutuelleUpdateComponent } from './mutuelle-update.component';

describe('Component Tests', () => {
  describe('Mutuelle Management Update Component', () => {
    let comp: MutuelleUpdateComponent;
    let fixture: ComponentFixture<MutuelleUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let mutuelleService: MutuelleService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [MutuelleUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(MutuelleUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(MutuelleUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      mutuelleService = TestBed.inject(MutuelleService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const mutuelle: IMutuelle = { id: 456 };

        activatedRoute.data = of({ mutuelle });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(mutuelle));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const mutuelle = { id: 123 };
        spyOn(mutuelleService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ mutuelle });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: mutuelle }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(mutuelleService.update).toHaveBeenCalledWith(mutuelle);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const mutuelle = new Mutuelle();
        spyOn(mutuelleService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ mutuelle });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: mutuelle }));
        saveSubject.complete();

        // THEN
        expect(mutuelleService.create).toHaveBeenCalledWith(mutuelle);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const mutuelle = { id: 123 };
        spyOn(mutuelleService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ mutuelle });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(mutuelleService.update).toHaveBeenCalledWith(mutuelle);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

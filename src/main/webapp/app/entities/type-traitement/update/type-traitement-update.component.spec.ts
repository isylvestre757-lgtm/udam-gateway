jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { TypeTraitementService } from '../service/type-traitement.service';
import { ITypeTraitement, TypeTraitement } from '../type-traitement.model';

import { TypeTraitementUpdateComponent } from './type-traitement-update.component';

describe('Component Tests', () => {
  describe('TypeTraitement Management Update Component', () => {
    let comp: TypeTraitementUpdateComponent;
    let fixture: ComponentFixture<TypeTraitementUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let typeTraitementService: TypeTraitementService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TypeTraitementUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(TypeTraitementUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(TypeTraitementUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      typeTraitementService = TestBed.inject(TypeTraitementService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const typeTraitement: ITypeTraitement = { id: 456 };

        activatedRoute.data = of({ typeTraitement });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(typeTraitement));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeTraitement = { id: 123 };
        spyOn(typeTraitementService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeTraitement });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: typeTraitement }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(typeTraitementService.update).toHaveBeenCalledWith(typeTraitement);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeTraitement = new TypeTraitement();
        spyOn(typeTraitementService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeTraitement });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: typeTraitement }));
        saveSubject.complete();

        // THEN
        expect(typeTraitementService.create).toHaveBeenCalledWith(typeTraitement);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeTraitement = { id: 123 };
        spyOn(typeTraitementService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeTraitement });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(typeTraitementService.update).toHaveBeenCalledWith(typeTraitement);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

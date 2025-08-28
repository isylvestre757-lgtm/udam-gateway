jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { TypeGroupeService } from '../service/type-groupe.service';
import { ITypeGroupe, TypeGroupe } from '../type-groupe.model';

import { TypeGroupeUpdateComponent } from './type-groupe-update.component';

describe('Component Tests', () => {
  describe('TypeGroupe Management Update Component', () => {
    let comp: TypeGroupeUpdateComponent;
    let fixture: ComponentFixture<TypeGroupeUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let typeGroupeService: TypeGroupeService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TypeGroupeUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(TypeGroupeUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(TypeGroupeUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      typeGroupeService = TestBed.inject(TypeGroupeService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const typeGroupe: ITypeGroupe = { id: 456 };

        activatedRoute.data = of({ typeGroupe });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(typeGroupe));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeGroupe = { id: 123 };
        spyOn(typeGroupeService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeGroupe });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: typeGroupe }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(typeGroupeService.update).toHaveBeenCalledWith(typeGroupe);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeGroupe = new TypeGroupe();
        spyOn(typeGroupeService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeGroupe });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: typeGroupe }));
        saveSubject.complete();

        // THEN
        expect(typeGroupeService.create).toHaveBeenCalledWith(typeGroupe);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeGroupe = { id: 123 };
        spyOn(typeGroupeService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeGroupe });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(typeGroupeService.update).toHaveBeenCalledWith(typeGroupe);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

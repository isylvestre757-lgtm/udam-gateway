jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { TypeBeneficiaireService } from '../service/type-beneficiaire.service';
import { ITypeBeneficiaire, TypeBeneficiaire } from '../type-beneficiaire.model';

import { TypeBeneficiaireUpdateComponent } from './type-beneficiaire-update.component';

describe('Component Tests', () => {
  describe('TypeBeneficiaire Management Update Component', () => {
    let comp: TypeBeneficiaireUpdateComponent;
    let fixture: ComponentFixture<TypeBeneficiaireUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let typeBeneficiaireService: TypeBeneficiaireService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TypeBeneficiaireUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(TypeBeneficiaireUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(TypeBeneficiaireUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      typeBeneficiaireService = TestBed.inject(TypeBeneficiaireService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const typeBeneficiaire: ITypeBeneficiaire = { id: 456 };

        activatedRoute.data = of({ typeBeneficiaire });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(typeBeneficiaire));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeBeneficiaire = { id: 123 };
        spyOn(typeBeneficiaireService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeBeneficiaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: typeBeneficiaire }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(typeBeneficiaireService.update).toHaveBeenCalledWith(typeBeneficiaire);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeBeneficiaire = new TypeBeneficiaire();
        spyOn(typeBeneficiaireService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeBeneficiaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: typeBeneficiaire }));
        saveSubject.complete();

        // THEN
        expect(typeBeneficiaireService.create).toHaveBeenCalledWith(typeBeneficiaire);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeBeneficiaire = { id: 123 };
        spyOn(typeBeneficiaireService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeBeneficiaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(typeBeneficiaireService.update).toHaveBeenCalledWith(typeBeneficiaire);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';
import { TypeBeneficiaireForfaitUpdateComponent } from './type-beneficiaire-forfait-update.component';
import { TypeBeneficiaireForfaitService } from '../service/type-beneficiaire-forfait.service';
import { ITypeBeneficiaireForfait, TypeBeneficiaireForfait } from '../type-beneficiaire-forfait.model';

describe('Component Tests', () => {
  describe('TypeBeneficiaireForfait Management Update Component', () => {
    let comp: TypeBeneficiaireForfaitUpdateComponent;
    let fixture: ComponentFixture<TypeBeneficiaireForfaitUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let typeBeneficiaireForfaitService: TypeBeneficiaireForfaitService;
    let typeBeneficiaireService: TypeBeneficiaireService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TypeBeneficiaireForfaitUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(TypeBeneficiaireForfaitUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(TypeBeneficiaireForfaitUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      typeBeneficiaireForfaitService = TestBed.inject(TypeBeneficiaireForfaitService);
      typeBeneficiaireService = TestBed.inject(TypeBeneficiaireService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call TypeBeneficiaire query and add missing value', () => {
        const typeBeneficiaireForfait: ITypeBeneficiaireForfait = { id: 456 };
        const typeBeneficiaire: ITypeBeneficiaire = { id: 9669 };
        typeBeneficiaireForfait.typeBeneficiaire = typeBeneficiaire;

        const typeBeneficiaireCollection: ITypeBeneficiaire[] = [{ id: 38397 }];
        spyOn(typeBeneficiaireService, 'query').and.returnValue(of(new HttpResponse({ body: typeBeneficiaireCollection })));
        const additionalTypeBeneficiaires = [typeBeneficiaire];
        const expectedCollection: ITypeBeneficiaire[] = [...additionalTypeBeneficiaires, ...typeBeneficiaireCollection];
        spyOn(typeBeneficiaireService, 'addTypeBeneficiaireToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ typeBeneficiaireForfait });
        comp.ngOnInit();

        expect(typeBeneficiaireService.query).toHaveBeenCalled();
        expect(typeBeneficiaireService.addTypeBeneficiaireToCollectionIfMissing).toHaveBeenCalledWith(
          typeBeneficiaireCollection,
          ...additionalTypeBeneficiaires
        );
        expect(comp.typeBeneficiairesSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const typeBeneficiaireForfait: ITypeBeneficiaireForfait = { id: 456 };
        const typeBeneficiaire: ITypeBeneficiaire = { id: 50770 };
        typeBeneficiaireForfait.typeBeneficiaire = typeBeneficiaire;

        activatedRoute.data = of({ typeBeneficiaireForfait });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(typeBeneficiaireForfait));
        expect(comp.typeBeneficiairesSharedCollection).toContain(typeBeneficiaire);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeBeneficiaireForfait = { id: 123 };
        spyOn(typeBeneficiaireForfaitService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeBeneficiaireForfait });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: typeBeneficiaireForfait }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(typeBeneficiaireForfaitService.update).toHaveBeenCalledWith(typeBeneficiaireForfait);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeBeneficiaireForfait = new TypeBeneficiaireForfait();
        spyOn(typeBeneficiaireForfaitService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeBeneficiaireForfait });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: typeBeneficiaireForfait }));
        saveSubject.complete();

        // THEN
        expect(typeBeneficiaireForfaitService.create).toHaveBeenCalledWith(typeBeneficiaireForfait);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeBeneficiaireForfait = { id: 123 };
        spyOn(typeBeneficiaireForfaitService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeBeneficiaireForfait });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(typeBeneficiaireForfaitService.update).toHaveBeenCalledWith(typeBeneficiaireForfait);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackTypeBeneficiaireById', () => {
        it('Should return tracked Forfait primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackTypeBeneficiaireById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

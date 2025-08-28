jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { TypeBeneficiairePaquetSoinService } from '../service/type-beneficiaire-paquet-soin.service';
import { ITypeBeneficiairePaquetSoin, TypeBeneficiairePaquetSoin } from '../type-beneficiaire-paquet-soin.model';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';

import { TypeBeneficiairePaquetSoinUpdateComponent } from './type-beneficiaire-paquet-soin-update.component';

describe('Component Tests', () => {
  describe('TypeBeneficiairePaquetSoin Management Update Component', () => {
    let comp: TypeBeneficiairePaquetSoinUpdateComponent;
    let fixture: ComponentFixture<TypeBeneficiairePaquetSoinUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let typeBeneficiairePaquetSoinService: TypeBeneficiairePaquetSoinService;
    let typeBeneficiaireService: TypeBeneficiaireService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TypeBeneficiairePaquetSoinUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(TypeBeneficiairePaquetSoinUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(TypeBeneficiairePaquetSoinUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      typeBeneficiairePaquetSoinService = TestBed.inject(TypeBeneficiairePaquetSoinService);
      typeBeneficiaireService = TestBed.inject(TypeBeneficiaireService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call TypeBeneficiaire query and add missing value', () => {
        const typeBeneficiairePaquetSoin: ITypeBeneficiairePaquetSoin = { id: 456 };
        const typeBeneficiaire: ITypeBeneficiaire = { id: 9669 };
        typeBeneficiairePaquetSoin.typeBeneficiaire = typeBeneficiaire;

        const typeBeneficiaireCollection: ITypeBeneficiaire[] = [{ id: 38397 }];
        spyOn(typeBeneficiaireService, 'query').and.returnValue(of(new HttpResponse({ body: typeBeneficiaireCollection })));
        const additionalTypeBeneficiaires = [typeBeneficiaire];
        const expectedCollection: ITypeBeneficiaire[] = [...additionalTypeBeneficiaires, ...typeBeneficiaireCollection];
        spyOn(typeBeneficiaireService, 'addTypeBeneficiaireToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ typeBeneficiairePaquetSoin });
        comp.ngOnInit();

        expect(typeBeneficiaireService.query).toHaveBeenCalled();
        expect(typeBeneficiaireService.addTypeBeneficiaireToCollectionIfMissing).toHaveBeenCalledWith(
          typeBeneficiaireCollection,
          ...additionalTypeBeneficiaires
        );
        expect(comp.typeBeneficiairesSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const typeBeneficiairePaquetSoin: ITypeBeneficiairePaquetSoin = { id: 456 };
        const typeBeneficiaire: ITypeBeneficiaire = { id: 50770 };
        typeBeneficiairePaquetSoin.typeBeneficiaire = typeBeneficiaire;

        activatedRoute.data = of({ typeBeneficiairePaquetSoin });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(typeBeneficiairePaquetSoin));
        expect(comp.typeBeneficiairesSharedCollection).toContain(typeBeneficiaire);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeBeneficiairePaquetSoin = { id: 123 };
        spyOn(typeBeneficiairePaquetSoinService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeBeneficiairePaquetSoin });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: typeBeneficiairePaquetSoin }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(typeBeneficiairePaquetSoinService.update).toHaveBeenCalledWith(typeBeneficiairePaquetSoin);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeBeneficiairePaquetSoin = new TypeBeneficiairePaquetSoin();
        spyOn(typeBeneficiairePaquetSoinService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeBeneficiairePaquetSoin });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: typeBeneficiairePaquetSoin }));
        saveSubject.complete();

        // THEN
        expect(typeBeneficiairePaquetSoinService.create).toHaveBeenCalledWith(typeBeneficiairePaquetSoin);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typeBeneficiairePaquetSoin = { id: 123 };
        spyOn(typeBeneficiairePaquetSoinService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typeBeneficiairePaquetSoin });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(typeBeneficiairePaquetSoinService.update).toHaveBeenCalledWith(typeBeneficiairePaquetSoin);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackTypeBeneficiaireById', () => {
        it('Should return tracked PaquetSoin primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackTypeBeneficiaireById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

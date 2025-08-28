jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { BeneficiaireService } from '../service/beneficiaire.service';
import { IBeneficiaire, Beneficiaire } from '../beneficiaire.model';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';
import { ITypePiece } from 'app/entities/type-piece/type-piece.model';
import { TypePieceService } from 'app/entities/type-piece/service/type-piece.service';

import { BeneficiaireUpdateComponent } from './beneficiaire-update.component';

describe('Component Tests', () => {
  describe('Beneficiaire Management Update Component', () => {
    let comp: BeneficiaireUpdateComponent;
    let fixture: ComponentFixture<BeneficiaireUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let beneficiaireService: BeneficiaireService;
    let typeBeneficiaireService: TypeBeneficiaireService;
    let typePieceService: TypePieceService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [BeneficiaireUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(BeneficiaireUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(BeneficiaireUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      beneficiaireService = TestBed.inject(BeneficiaireService);
      typeBeneficiaireService = TestBed.inject(TypeBeneficiaireService);
      typePieceService = TestBed.inject(TypePieceService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call TypeBeneficiaire query and add missing value', () => {
        const beneficiaire: IBeneficiaire = { id: 456 };
        const typeBeneficiaire: ITypeBeneficiaire = { id: 63763 };
        beneficiaire.typeBeneficiaire = typeBeneficiaire;

        const typeBeneficiaireCollection: ITypeBeneficiaire[] = [{ id: 81129 }];
        spyOn(typeBeneficiaireService, 'query').and.returnValue(of(new HttpResponse({ body: typeBeneficiaireCollection })));
        const additionalTypeBeneficiaires = [typeBeneficiaire];
        const expectedCollection: ITypeBeneficiaire[] = [...additionalTypeBeneficiaires, ...typeBeneficiaireCollection];
        spyOn(typeBeneficiaireService, 'addTypeBeneficiaireToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ beneficiaire });
        comp.ngOnInit();

        expect(typeBeneficiaireService.query).toHaveBeenCalled();
        expect(typeBeneficiaireService.addTypeBeneficiaireToCollectionIfMissing).toHaveBeenCalledWith(
          typeBeneficiaireCollection,
          ...additionalTypeBeneficiaires
        );
        expect(comp.typeBeneficiairesSharedCollection).toEqual(expectedCollection);
      });

      it('Should call TypePiece query and add missing value', () => {
        const beneficiaire: IBeneficiaire = { id: 456 };
        const typePiece: ITypePiece = { id: 67709 };
        beneficiaire.typePiece = typePiece;

        const typePieceCollection: ITypePiece[] = [{ id: 96824 }];
        spyOn(typePieceService, 'query').and.returnValue(of(new HttpResponse({ body: typePieceCollection })));
        const additionalTypePieces = [typePiece];
        const expectedCollection: ITypePiece[] = [...additionalTypePieces, ...typePieceCollection];
        spyOn(typePieceService, 'addTypePieceToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ beneficiaire });
        comp.ngOnInit();

        expect(typePieceService.query).toHaveBeenCalled();
        expect(typePieceService.addTypePieceToCollectionIfMissing).toHaveBeenCalledWith(typePieceCollection, ...additionalTypePieces);
        expect(comp.typePiecesSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const beneficiaire: IBeneficiaire = { id: 456 };
        const typeBeneficiaire: ITypeBeneficiaire = { id: 5283 };
        beneficiaire.typeBeneficiaire = typeBeneficiaire;
        const typePiece: ITypePiece = { id: 82167 };
        beneficiaire.typePiece = typePiece;

        activatedRoute.data = of({ beneficiaire });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(beneficiaire));
        expect(comp.typeBeneficiairesSharedCollection).toContain(typeBeneficiaire);
        expect(comp.typePiecesSharedCollection).toContain(typePiece);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const beneficiaire = { id: 123 };
        spyOn(beneficiaireService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ beneficiaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: beneficiaire }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(beneficiaireService.update).toHaveBeenCalledWith(beneficiaire);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const beneficiaire = new Beneficiaire();
        spyOn(beneficiaireService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ beneficiaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: beneficiaire }));
        saveSubject.complete();

        // THEN
        expect(beneficiaireService.create).toHaveBeenCalledWith(beneficiaire);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const beneficiaire = { id: 123 };
        spyOn(beneficiaireService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ beneficiaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(beneficiaireService.update).toHaveBeenCalledWith(beneficiaire);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackTypeBeneficiaireById', () => {
        it('Should return tracked TypeBeneficiaire primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackTypeBeneficiaireById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });

      describe('trackTypePieceById', () => {
        it('Should return tracked TypePiece primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackTypePieceById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

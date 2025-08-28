jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { TypePieceService } from '../service/type-piece.service';
import { ITypePiece, TypePiece } from '../type-piece.model';

import { TypePieceUpdateComponent } from './type-piece-update.component';

describe('Component Tests', () => {
  describe('TypePiece Management Update Component', () => {
    let comp: TypePieceUpdateComponent;
    let fixture: ComponentFixture<TypePieceUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let typePieceService: TypePieceService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TypePieceUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(TypePieceUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(TypePieceUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      typePieceService = TestBed.inject(TypePieceService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const typePiece: ITypePiece = { id: 456 };

        activatedRoute.data = of({ typePiece });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(typePiece));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typePiece = { id: 123 };
        spyOn(typePieceService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typePiece });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: typePiece }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(typePieceService.update).toHaveBeenCalledWith(typePiece);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typePiece = new TypePiece();
        spyOn(typePieceService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typePiece });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: typePiece }));
        saveSubject.complete();

        // THEN
        expect(typePieceService.create).toHaveBeenCalledWith(typePiece);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const typePiece = { id: 123 };
        spyOn(typePieceService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ typePiece });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(typePieceService.update).toHaveBeenCalledWith(typePiece);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

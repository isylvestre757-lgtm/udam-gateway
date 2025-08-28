jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { TraitementService } from '../service/traitement.service';
import { ITraitement, Traitement } from '../traitement.model';
import { ITypeTraitement } from 'app/entities/type-traitement/type-traitement.model';
import { TypeTraitementService } from 'app/entities/type-traitement/service/type-traitement.service';

import { TraitementUpdateComponent } from './traitement-update.component';

describe('Component Tests', () => {
  describe('Traitement Management Update Component', () => {
    let comp: TraitementUpdateComponent;
    let fixture: ComponentFixture<TraitementUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let traitementService: TraitementService;
    let typeTraitementService: TypeTraitementService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TraitementUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(TraitementUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(TraitementUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      traitementService = TestBed.inject(TraitementService);
      typeTraitementService = TestBed.inject(TypeTraitementService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call TypeTraitement query and add missing value', () => {
        const traitement: ITraitement = { id: 456 };
        const typeTraitement: ITypeTraitement = { id: 15993 };
        traitement.typeTraitement = typeTraitement;

        const typeTraitementCollection: ITypeTraitement[] = [{ id: 79301 }];
        spyOn(typeTraitementService, 'query').and.returnValue(of(new HttpResponse({ body: typeTraitementCollection })));
        const additionalTypeTraitements = [typeTraitement];
        const expectedCollection: ITypeTraitement[] = [...additionalTypeTraitements, ...typeTraitementCollection];
        spyOn(typeTraitementService, 'addTypeTraitementToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ traitement });
        comp.ngOnInit();

        expect(typeTraitementService.query).toHaveBeenCalled();
        expect(typeTraitementService.addTypeTraitementToCollectionIfMissing).toHaveBeenCalledWith(
          typeTraitementCollection,
          ...additionalTypeTraitements
        );
        expect(comp.typeTraitementsSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const traitement: ITraitement = { id: 456 };
        const typeTraitement: ITypeTraitement = { id: 14044 };
        traitement.typeTraitement = typeTraitement;

        activatedRoute.data = of({ traitement });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(traitement));
        expect(comp.typeTraitementsSharedCollection).toContain(typeTraitement);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const traitement = { id: 123 };
        spyOn(traitementService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ traitement });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: traitement }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(traitementService.update).toHaveBeenCalledWith(traitement);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const traitement = new Traitement();
        spyOn(traitementService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ traitement });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: traitement }));
        saveSubject.complete();

        // THEN
        expect(traitementService.create).toHaveBeenCalledWith(traitement);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const traitement = { id: 123 };
        spyOn(traitementService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ traitement });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(traitementService.update).toHaveBeenCalledWith(traitement);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackTypeTraitementById', () => {
        it('Should return tracked TypeTraitement primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackTypeTraitementById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

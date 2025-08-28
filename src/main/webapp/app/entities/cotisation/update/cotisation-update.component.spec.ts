jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { CotisationService } from '../service/cotisation.service';
import { ICotisation, Cotisation } from '../cotisation.model';
import { ITypeCotisation } from 'app/entities/type-cotisation/type-cotisation.model';
import { TypeCotisationService } from 'app/entities/type-cotisation/service/type-cotisation.service';

import { CotisationUpdateComponent } from './cotisation-update.component';

describe('Component Tests', () => {
  describe('Cotisation Management Update Component', () => {
    let comp: CotisationUpdateComponent;
    let fixture: ComponentFixture<CotisationUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let cotisationService: CotisationService;
    let typeCotisationService: TypeCotisationService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [CotisationUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(CotisationUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(CotisationUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      cotisationService = TestBed.inject(CotisationService);
      typeCotisationService = TestBed.inject(TypeCotisationService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call TypeCotisation query and add missing value', () => {
        const cotisation: ICotisation = { id: 456 };
        const typeCotisation: ITypeCotisation = { id: 27028 };
        cotisation.typeCotisation = typeCotisation;

        const typeCotisationCollection: ITypeCotisation[] = [{ id: 46670 }];
        spyOn(typeCotisationService, 'query').and.returnValue(of(new HttpResponse({ body: typeCotisationCollection })));
        const additionalTypeCotisations = [typeCotisation];
        const expectedCollection: ITypeCotisation[] = [...additionalTypeCotisations, ...typeCotisationCollection];
        spyOn(typeCotisationService, 'addTypeCotisationToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ cotisation });
        comp.ngOnInit();

        expect(typeCotisationService.query).toHaveBeenCalled();
        expect(typeCotisationService.addTypeCotisationToCollectionIfMissing).toHaveBeenCalledWith(
          typeCotisationCollection,
          ...additionalTypeCotisations
        );
        expect(comp.typeCotisationsSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const cotisation: ICotisation = { id: 456 };
        const typeCotisation: ITypeCotisation = { id: 87482 };
        cotisation.typeCotisation = typeCotisation;

        activatedRoute.data = of({ cotisation });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(cotisation));
        expect(comp.typeCotisationsSharedCollection).toContain(typeCotisation);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const cotisation = { id: 123 };
        spyOn(cotisationService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ cotisation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: cotisation }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(cotisationService.update).toHaveBeenCalledWith(cotisation);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const cotisation = new Cotisation();
        spyOn(cotisationService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ cotisation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: cotisation }));
        saveSubject.complete();

        // THEN
        expect(cotisationService.create).toHaveBeenCalledWith(cotisation);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const cotisation = { id: 123 };
        spyOn(cotisationService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ cotisation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(cotisationService.update).toHaveBeenCalledWith(cotisation);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackTypeCotisationById', () => {
        it('Should return tracked TypeCotisation primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackTypeCotisationById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

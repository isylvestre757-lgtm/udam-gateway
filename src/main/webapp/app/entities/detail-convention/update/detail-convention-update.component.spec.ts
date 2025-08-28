jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { DetailConventionService } from '../service/detail-convention.service';
import { IDetailConvention, DetailConvention } from '../detail-convention.model';
import { IConvention } from 'app/entities/convention/convention.model';
import { ConventionService } from 'app/entities/convention/service/convention.service';

import { DetailConventionUpdateComponent } from './detail-convention-update.component';

describe('Component Tests', () => {
  describe('DetailConvention Management Update Component', () => {
    let comp: DetailConventionUpdateComponent;
    let fixture: ComponentFixture<DetailConventionUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let detailConventionService: DetailConventionService;
    let conventionService: ConventionService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [DetailConventionUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(DetailConventionUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(DetailConventionUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      detailConventionService = TestBed.inject(DetailConventionService);
      conventionService = TestBed.inject(ConventionService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call Convention query and add missing value', () => {
        const detailConvention: IDetailConvention = { id: 456 };
        const convention: IConvention = { id: 61473 };
        detailConvention.convention = convention;

        const conventionCollection: IConvention[] = [{ id: 27801 }];
        spyOn(conventionService, 'query').and.returnValue(of(new HttpResponse({ body: conventionCollection })));
        const additionalConventions = [convention];
        const expectedCollection: IConvention[] = [...additionalConventions, ...conventionCollection];
        spyOn(conventionService, 'addConventionToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ detailConvention });
        comp.ngOnInit();

        expect(conventionService.query).toHaveBeenCalled();
        expect(conventionService.addConventionToCollectionIfMissing).toHaveBeenCalledWith(conventionCollection, ...additionalConventions);
        expect(comp.conventionsSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const detailConvention: IDetailConvention = { id: 456 };
        const convention: IConvention = { id: 97346 };
        detailConvention.convention = convention;

        activatedRoute.data = of({ detailConvention });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(detailConvention));
        expect(comp.conventionsSharedCollection).toContain(convention);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const detailConvention = { id: 123 };
        spyOn(detailConventionService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ detailConvention });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: detailConvention }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(detailConventionService.update).toHaveBeenCalledWith(detailConvention);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const detailConvention = new DetailConvention();
        spyOn(detailConventionService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ detailConvention });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: detailConvention }));
        saveSubject.complete();

        // THEN
        expect(detailConventionService.create).toHaveBeenCalledWith(detailConvention);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const detailConvention = { id: 123 };
        spyOn(detailConventionService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ detailConvention });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(detailConventionService.update).toHaveBeenCalledWith(detailConvention);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackConventionById', () => {
        it('Should return tracked Convention primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackConventionById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

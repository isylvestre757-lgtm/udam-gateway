jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { DetailVisiteService } from '../service/detail-visite.service';
import { IDetailVisite, DetailVisite } from '../detail-visite.model';
import { IVisite } from 'app/entities/visite/visite.model';
import { VisiteService } from 'app/entities/visite/service/visite.service';

import { DetailVisiteUpdateComponent } from './detail-visite-update.component';

describe('Component Tests', () => {
  describe('DetailVisite Management Update Component', () => {
    let comp: DetailVisiteUpdateComponent;
    let fixture: ComponentFixture<DetailVisiteUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let detailVisiteService: DetailVisiteService;
    let visiteService: VisiteService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [DetailVisiteUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(DetailVisiteUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(DetailVisiteUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      detailVisiteService = TestBed.inject(DetailVisiteService);
      visiteService = TestBed.inject(VisiteService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call Visite query and add missing value', () => {
        const detailVisite: IDetailVisite = { id: 456 };
        const visite: IVisite = { id: 46284 };
        detailVisite.visite = visite;

        const visiteCollection: IVisite[] = [{ id: 15994 }];
        spyOn(visiteService, 'query').and.returnValue(of(new HttpResponse({ body: visiteCollection })));
        const additionalVisites = [visite];
        const expectedCollection: IVisite[] = [...additionalVisites, ...visiteCollection];
        spyOn(visiteService, 'addVisiteToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ detailVisite });
        comp.ngOnInit();

        expect(visiteService.query).toHaveBeenCalled();
        expect(visiteService.addVisiteToCollectionIfMissing).toHaveBeenCalledWith(visiteCollection, ...additionalVisites);
        expect(comp.visitesSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const detailVisite: IDetailVisite = { id: 456 };
        const visite: IVisite = { id: 87513 };
        detailVisite.visite = visite;

        activatedRoute.data = of({ detailVisite });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(detailVisite));
        expect(comp.visitesSharedCollection).toContain(visite);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const detailVisite = { id: 123 };
        spyOn(detailVisiteService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ detailVisite });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: detailVisite }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(detailVisiteService.update).toHaveBeenCalledWith(detailVisite);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const detailVisite = new DetailVisite();
        spyOn(detailVisiteService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ detailVisite });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: detailVisite }));
        saveSubject.complete();

        // THEN
        expect(detailVisiteService.create).toHaveBeenCalledWith(detailVisite);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const detailVisite = { id: 123 };
        spyOn(detailVisiteService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ detailVisite });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(detailVisiteService.update).toHaveBeenCalledWith(detailVisite);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackVisiteById', () => {
        it('Should return tracked Visite primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackVisiteById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

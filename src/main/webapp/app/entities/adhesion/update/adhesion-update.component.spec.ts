jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { AdhesionService } from '../service/adhesion.service';
import { IAdhesion, Adhesion } from '../adhesion.model';
import { IGroupe } from 'app/entities/groupe/groupe.model';
import { GroupeService } from 'app/entities/groupe/service/groupe.service';
import { ICotisation } from 'app/entities/cotisation/cotisation.model';
import { CotisationService } from 'app/entities/cotisation/service/cotisation.service';

import { AdhesionUpdateComponent } from './adhesion-update.component';

describe('Component Tests', () => {
  describe('Adhesion Management Update Component', () => {
    let comp: AdhesionUpdateComponent;
    let fixture: ComponentFixture<AdhesionUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let adhesionService: AdhesionService;
    let groupeService: GroupeService;
    let cotisationService: CotisationService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [AdhesionUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(AdhesionUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(AdhesionUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      adhesionService = TestBed.inject(AdhesionService);
      groupeService = TestBed.inject(GroupeService);
      cotisationService = TestBed.inject(CotisationService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call Groupe query and add missing value', () => {
        const adhesion: IAdhesion = { id: 456 };
        const groupe: IGroupe = { id: 57211 };
        adhesion = groupe;

        const groupeCollection: IGroupe[] = [{ id: 84194 }];
        spyOn(groupeService, 'query').and.returnValue(of(new HttpResponse({ body: groupeCollection })));
        const additionalGroupes = [groupe];
        const expectedCollection: IGroupe[] = [...additionalGroupes, ...groupeCollection];
        spyOn(groupeService, 'addGroupeToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ adhesion });
        comp.ngOnInit();

        expect(groupeService.query).toHaveBeenCalled();
        expect(groupeService.addGroupeToCollectionIfMissing).toHaveBeenCalledWith(groupeCollection, ...additionalGroupes);
        expect(comp.groupesSharedCollection).toEqual(expectedCollection);
      });

      it('Should call Cotisation query and add missing value', () => {
        const adhesion: IAdhesion = { id: 456 };
        const cotisation: ICotisation = { id: 8547 };
        adhesion.cotisation = cotisation;

        const cotisationCollection: ICotisation[] = [{ id: 52554 }];
        spyOn(cotisationService, 'query').and.returnValue(of(new HttpResponse({ body: cotisationCollection })));
        const additionalCotisations = [cotisation];
        const expectedCollection: ICotisation[] = [...additionalCotisations, ...cotisationCollection];
        spyOn(cotisationService, 'addCotisationToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ adhesion });
        comp.ngOnInit();

        expect(cotisationService.query).toHaveBeenCalled();
        expect(cotisationService.addCotisationToCollectionIfMissing).toHaveBeenCalledWith(cotisationCollection, ...additionalCotisations);
        expect(comp.cotisationsSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const adhesion: IAdhesion = { id: 456 };
        const groupe: IGroupe = { id: 16321 };
        adhesion = groupe;
        const cotisation: ICotisation = { id: 89767 };
        adhesion.cotisation = cotisation;

        activatedRoute.data = of({ adhesion });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(adhesion));
        expect(comp.groupesSharedCollection).toContain(groupe);
        expect(comp.cotisationsSharedCollection).toContain(cotisation);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const adhesion = { id: 123 };
        spyOn(adhesionService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ adhesion });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: adhesion }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(adhesionService.update).toHaveBeenCalledWith(adhesion);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const adhesion = new Adhesion();
        spyOn(adhesionService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ adhesion });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: adhesion }));
        saveSubject.complete();

        // THEN
        expect(adhesionService.create).toHaveBeenCalledWith(adhesion);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const adhesion = { id: 123 };
        spyOn(adhesionService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ adhesion });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(adhesionService.update).toHaveBeenCalledWith(adhesion);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackGroupeById', () => {
        it('Should return tracked Groupe primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackGroupeById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });

      describe('trackCotisationById', () => {
        it('Should return tracked Cotisation primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackCotisationById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

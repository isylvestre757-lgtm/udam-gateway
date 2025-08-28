jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { RelationService } from '../service/relation.service';
import { IRelation, Relation } from '../relation.model';
import { IGroupe } from 'app/entities/groupe/groupe.model';
import { GroupeService } from 'app/entities/groupe/service/groupe.service';

import { RelationUpdateComponent } from './relation-update.component';

describe('Component Tests', () => {
  describe('Relation Management Update Component', () => {
    let comp: RelationUpdateComponent;
    let fixture: ComponentFixture<RelationUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let relationService: RelationService;
    let groupeService: GroupeService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [RelationUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(RelationUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(RelationUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      relationService = TestBed.inject(RelationService);
      groupeService = TestBed.inject(GroupeService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call Groupe query and add missing value', () => {
        const relation: IRelation = { id: 456 };
        const typeGroupe: IGroupe = { id: 97291 };
        relation.typeGroupe = typeGroupe;

        const groupeCollection: IGroupe[] = [{ id: 73436 }];
        spyOn(groupeService, 'query').and.returnValue(of(new HttpResponse({ body: groupeCollection })));
        const additionalGroupes = [typeGroupe];
        const expectedCollection: IGroupe[] = [...additionalGroupes, ...groupeCollection];
        spyOn(groupeService, 'addGroupeToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ relation });
        comp.ngOnInit();

        expect(groupeService.query).toHaveBeenCalled();
        expect(groupeService.addGroupeToCollectionIfMissing).toHaveBeenCalledWith(groupeCollection, ...additionalGroupes);
        expect(comp.groupesSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const relation: IRelation = { id: 456 };
        const typeGroupe: IGroupe = { id: 57443 };
        relation.typeGroupe = typeGroupe;

        activatedRoute.data = of({ relation });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(relation));
        expect(comp.groupesSharedCollection).toContain(typeGroupe);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const relation = { id: 123 };
        spyOn(relationService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ relation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: relation }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(relationService.update).toHaveBeenCalledWith(relation);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const relation = new Relation();
        spyOn(relationService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ relation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: relation }));
        saveSubject.complete();

        // THEN
        expect(relationService.create).toHaveBeenCalledWith(relation);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const relation = { id: 123 };
        spyOn(relationService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ relation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(relationService.update).toHaveBeenCalledWith(relation);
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
    });
  });
});

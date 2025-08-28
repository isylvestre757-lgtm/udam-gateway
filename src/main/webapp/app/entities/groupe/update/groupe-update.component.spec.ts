jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { GroupeService } from '../service/groupe.service';
import { IGroupe, Groupe } from '../groupe.model';
import { ITypeGroupe } from 'app/entities/type-groupe/type-groupe.model';
import { TypeGroupeService } from 'app/entities/type-groupe/service/type-groupe.service';

import { GroupeUpdateComponent } from './groupe-update.component';

describe('Component Tests', () => {
  describe('Groupe Management Update Component', () => {
    let comp: GroupeUpdateComponent;
    let fixture: ComponentFixture<GroupeUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let groupeService: GroupeService;
    let typeGroupeService: TypeGroupeService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [GroupeUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(GroupeUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(GroupeUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      groupeService = TestBed.inject(GroupeService);
      typeGroupeService = TestBed.inject(TypeGroupeService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call TypeGroupe query and add missing value', () => {
        const groupe: IGroupe = { id: 456 };
        const typeGroupe: ITypeGroupe = { id: 76792 };
        groupe.typeGroupe = typeGroupe;

        const typeGroupeCollection: ITypeGroupe[] = [{ id: 45793 }];
        spyOn(typeGroupeService, 'query').and.returnValue(of(new HttpResponse({ body: typeGroupeCollection })));
        const additionalTypeGroupes = [typeGroupe];
        const expectedCollection: ITypeGroupe[] = [...additionalTypeGroupes, ...typeGroupeCollection];
        spyOn(typeGroupeService, 'addTypeGroupeToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ groupe });
        comp.ngOnInit();

        expect(typeGroupeService.query).toHaveBeenCalled();
        expect(typeGroupeService.addTypeGroupeToCollectionIfMissing).toHaveBeenCalledWith(typeGroupeCollection, ...additionalTypeGroupes);
        expect(comp.typeGroupesSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const groupe: IGroupe = { id: 456 };
        const typeGroupe: ITypeGroupe = { id: 82022 };
        groupe.typeGroupe = typeGroupe;

        activatedRoute.data = of({ groupe });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(groupe));
        expect(comp.typeGroupesSharedCollection).toContain(typeGroupe);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const groupe = { id: 123 };
        spyOn(groupeService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ groupe });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: groupe }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(groupeService.update).toHaveBeenCalledWith(groupe);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const groupe = new Groupe();
        spyOn(groupeService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ groupe });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: groupe }));
        saveSubject.complete();

        // THEN
        expect(groupeService.create).toHaveBeenCalledWith(groupe);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const groupe = { id: 123 };
        spyOn(groupeService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ groupe });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(groupeService.update).toHaveBeenCalledWith(groupe);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackTypeGroupeById', () => {
        it('Should return tracked TypeGroupe primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackTypeGroupeById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

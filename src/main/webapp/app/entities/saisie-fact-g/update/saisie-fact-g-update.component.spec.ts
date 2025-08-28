jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { SaisieFactGService } from '../service/saisie-fact-g.service';
import { ISaisieFactG, SaisieFactG } from '../saisie-fact-g.model';

import { SaisieFactGUpdateComponent } from './saisie-fact-g-update.component';

describe('Component Tests', () => {
  describe('SaisieFactG Management Update Component', () => {
    let comp: SaisieFactGUpdateComponent;
    let fixture: ComponentFixture<SaisieFactGUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let saisieFactGService: SaisieFactGService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [SaisieFactGUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(SaisieFactGUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(SaisieFactGUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      saisieFactGService = TestBed.inject(SaisieFactGService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const saisieFactG: ISaisieFactG = { id: 456 };

        activatedRoute.data = of({ saisieFactG });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(saisieFactG));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const saisieFactG = { id: 123 };
        spyOn(saisieFactGService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ saisieFactG });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: saisieFactG }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(saisieFactGService.update).toHaveBeenCalledWith(saisieFactG);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const saisieFactG = new SaisieFactG();
        spyOn(saisieFactGService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ saisieFactG });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: saisieFactG }));
        saveSubject.complete();

        // THEN
        expect(saisieFactGService.create).toHaveBeenCalledWith(saisieFactG);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const saisieFactG = { id: 123 };
        spyOn(saisieFactGService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ saisieFactG });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(saisieFactGService.update).toHaveBeenCalledWith(saisieFactG);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

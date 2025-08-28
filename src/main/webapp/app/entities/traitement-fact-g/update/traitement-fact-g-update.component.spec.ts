jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { TraitementFactGService } from '../service/traitement-fact-g.service';
import { ITraitementFactG, TraitementFactG } from '../traitement-fact-g.model';

import { TraitementFactGUpdateComponent } from './traitement-fact-g-update.component';

describe('Component Tests', () => {
  describe('TraitementFactG Management Update Component', () => {
    let comp: TraitementFactGUpdateComponent;
    let fixture: ComponentFixture<TraitementFactGUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let traitementFactGService: TraitementFactGService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TraitementFactGUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(TraitementFactGUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(TraitementFactGUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      traitementFactGService = TestBed.inject(TraitementFactGService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const traitementFactG: ITraitementFactG = { id: 456 };

        activatedRoute.data = of({ traitementFactG });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(traitementFactG));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const traitementFactG = { id: 123 };
        spyOn(traitementFactGService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ traitementFactG });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: traitementFactG }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(traitementFactGService.update).toHaveBeenCalledWith(traitementFactG);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const traitementFactG = new TraitementFactG();
        spyOn(traitementFactGService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ traitementFactG });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: traitementFactG }));
        saveSubject.complete();

        // THEN
        expect(traitementFactGService.create).toHaveBeenCalledWith(traitementFactG);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const traitementFactG = { id: 123 };
        spyOn(traitementFactGService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ traitementFactG });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(traitementFactGService.update).toHaveBeenCalledWith(traitementFactG);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

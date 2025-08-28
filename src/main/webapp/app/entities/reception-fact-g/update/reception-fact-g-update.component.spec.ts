jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { ReceptionFactGService } from '../service/reception-fact-g.service';

import { ReceptionFactGUpdateComponent } from './reception-fact-g-update.component';
import { IFactureGlobale, FactureGlobale } from '../../../shared/model/facture-globale.model';

describe('Component Tests', () => {
  describe('ReceptionFactG Management Update Component', () => {
    let comp: ReceptionFactGUpdateComponent;
    let fixture: ComponentFixture<ReceptionFactGUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let receptionFactGService: ReceptionFactGService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [ReceptionFactGUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(ReceptionFactGUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(ReceptionFactGUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      receptionFactGService = TestBed.inject(ReceptionFactGService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const receptionFactG: IFactureGlobale = { id: 456 };

        activatedRoute.data = of({ receptionFactG });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(receptionFactG));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const receptionFactG = { id: 123 };
        spyOn(receptionFactGService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ receptionFactG });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: receptionFactG }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(receptionFactGService.update).toHaveBeenCalledWith(receptionFactG);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const receptionFactG = new FactureGlobale();
        spyOn(receptionFactGService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ receptionFactG });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: receptionFactG }));
        saveSubject.complete();

        // THEN
        expect(receptionFactGService.create).toHaveBeenCalledWith(receptionFactG);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const receptionFactG = { id: 123 };
        spyOn(receptionFactGService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ receptionFactG });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(receptionFactGService.update).toHaveBeenCalledWith(receptionFactG);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

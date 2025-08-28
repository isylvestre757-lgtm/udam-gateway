jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { HistoriqueService } from '../service/historique.service';
import { IHistorique, Historique } from '../historique.model';

import { HistoriqueUpdateComponent } from './historique-update.component';

describe('Component Tests', () => {
  describe('Historique Management Update Component', () => {
    let comp: HistoriqueUpdateComponent;
    let fixture: ComponentFixture<HistoriqueUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let historiqueService: HistoriqueService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [HistoriqueUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(HistoriqueUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(HistoriqueUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      historiqueService = TestBed.inject(HistoriqueService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const historique: IHistorique = { id: 456 };

        activatedRoute.data = of({ historique });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(historique));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const historique = { id: 123 };
        spyOn(historiqueService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ historique });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: historique }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(historiqueService.update).toHaveBeenCalledWith(historique);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const historique = new Historique();
        spyOn(historiqueService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ historique });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: historique }));
        saveSubject.complete();

        // THEN
        expect(historiqueService.create).toHaveBeenCalledWith(historique);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const historique = { id: 123 };
        spyOn(historiqueService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ historique });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(historiqueService.update).toHaveBeenCalledWith(historique);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

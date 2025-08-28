jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { HistoriquebenefquitteService } from '../service/historiquebenefquitte.service';
import { IHistoriquebenefquitte, Historiquebenefquitte } from '../historiquebenefquitte.model';

import { HistoriquebenefquitteUpdateComponent } from './historiquebenefquitte-update.component';

describe('Component Tests', () => {
  describe('Historiquebenefquitte Management Update Component', () => {
    let comp: HistoriquebenefquitteUpdateComponent;
    let fixture: ComponentFixture<HistoriquebenefquitteUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let historiquebenefquitteService: HistoriquebenefquitteService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [HistoriquebenefquitteUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(HistoriquebenefquitteUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(HistoriquebenefquitteUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      historiquebenefquitteService = TestBed.inject(HistoriquebenefquitteService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const historiquebenefquitte: IHistoriquebenefquitte = { id: 456 };

        activatedRoute.data = of({ historiquebenefquitte });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(historiquebenefquitte));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const historiquebenefquitte = { id: 123 };
        spyOn(historiquebenefquitteService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ historiquebenefquitte });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: historiquebenefquitte }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(historiquebenefquitteService.update).toHaveBeenCalledWith(historiquebenefquitte);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const historiquebenefquitte = new Historiquebenefquitte();
        spyOn(historiquebenefquitteService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ historiquebenefquitte });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: historiquebenefquitte }));
        saveSubject.complete();

        // THEN
        expect(historiquebenefquitteService.create).toHaveBeenCalledWith(historiquebenefquitte);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const historiquebenefquitte = { id: 123 };
        spyOn(historiquebenefquitteService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ historiquebenefquitte });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(historiquebenefquitteService.update).toHaveBeenCalledWith(historiquebenefquitte);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

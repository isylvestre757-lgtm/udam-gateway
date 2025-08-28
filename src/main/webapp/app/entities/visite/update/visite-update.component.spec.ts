jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { VisiteService } from '../service/visite.service';
import { IVisite, Visite } from '../visite.model';

import { VisiteUpdateComponent } from './visite-update.component';

describe('Component Tests', () => {
  describe('Visite Management Update Component', () => {
    let comp: VisiteUpdateComponent;
    let fixture: ComponentFixture<VisiteUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let visiteService: VisiteService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [VisiteUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(VisiteUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(VisiteUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      visiteService = TestBed.inject(VisiteService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const visite: IVisite = { id: 456 };

        activatedRoute.data = of({ visite });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(visite));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const visite = { id: 123 };
        spyOn(visiteService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ visite });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: visite }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(visiteService.update).toHaveBeenCalledWith(visite);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const visite = new Visite();
        spyOn(visiteService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ visite });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: visite }));
        saveSubject.complete();

        // THEN
        expect(visiteService.create).toHaveBeenCalledWith(visite);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const visite = { id: 123 };
        spyOn(visiteService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ visite });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(visiteService.update).toHaveBeenCalledWith(visite);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

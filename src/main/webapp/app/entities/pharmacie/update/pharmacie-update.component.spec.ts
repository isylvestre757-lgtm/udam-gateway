jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { PharmacieService } from '../service/pharmacie.service';
import { IPharmacie, Pharmacie } from '../pharmacie.model';

import { PharmacieUpdateComponent } from './pharmacie-update.component';

describe('Component Tests', () => {
  describe('Pharmacie Management Update Component', () => {
    let comp: PharmacieUpdateComponent;
    let fixture: ComponentFixture<PharmacieUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let pharmacieService: PharmacieService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [PharmacieUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(PharmacieUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(PharmacieUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      pharmacieService = TestBed.inject(PharmacieService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const pharmacie: IPharmacie = { id: 456 };

        activatedRoute.data = of({ pharmacie });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(pharmacie));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const pharmacie = { id: 123 };
        spyOn(pharmacieService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ pharmacie });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: pharmacie }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(pharmacieService.update).toHaveBeenCalledWith(pharmacie);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const pharmacie = new Pharmacie();
        spyOn(pharmacieService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ pharmacie });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: pharmacie }));
        saveSubject.complete();

        // THEN
        expect(pharmacieService.create).toHaveBeenCalledWith(pharmacie);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const pharmacie = { id: 123 };
        spyOn(pharmacieService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ pharmacie });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(pharmacieService.update).toHaveBeenCalledWith(pharmacie);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

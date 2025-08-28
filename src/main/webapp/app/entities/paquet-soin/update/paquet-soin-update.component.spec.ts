jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { PaquetSoinService } from '../service/paquet-soin.service';
import { IPaquetSoin, PaquetSoin } from '../paquet-soin.model';

import { PaquetSoinUpdateComponent } from './paquet-soin-update.component';

describe('Component Tests', () => {
  describe('PaquetSoin Management Update Component', () => {
    let comp: PaquetSoinUpdateComponent;
    let fixture: ComponentFixture<PaquetSoinUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let paquetSoinService: PaquetSoinService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [PaquetSoinUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(PaquetSoinUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(PaquetSoinUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      paquetSoinService = TestBed.inject(PaquetSoinService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const paquetSoin: IPaquetSoin = { id: 456 };

        activatedRoute.data = of({ paquetSoin });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(paquetSoin));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const paquetSoin = { id: 123 };
        spyOn(paquetSoinService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ paquetSoin });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: paquetSoin }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(paquetSoinService.update).toHaveBeenCalledWith(paquetSoin);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const paquetSoin = new PaquetSoin();
        spyOn(paquetSoinService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ paquetSoin });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: paquetSoin }));
        saveSubject.complete();

        // THEN
        expect(paquetSoinService.create).toHaveBeenCalledWith(paquetSoin);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const paquetSoin = { id: 123 };
        spyOn(paquetSoinService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ paquetSoin });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(paquetSoinService.update).toHaveBeenCalledWith(paquetSoin);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

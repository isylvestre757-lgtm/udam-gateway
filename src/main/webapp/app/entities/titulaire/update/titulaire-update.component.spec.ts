jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { TitulaireService } from '../service/titulaire.service';
import { ITitulaire, Titulaire } from '../titulaire.model';

import { TitulaireUpdateComponent } from './titulaire-update.component';

describe('Component Tests', () => {
  describe('Titulaire Management Update Component', () => {
    let comp: TitulaireUpdateComponent;
    let fixture: ComponentFixture<TitulaireUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let titulaireService: TitulaireService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TitulaireUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(TitulaireUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(TitulaireUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      titulaireService = TestBed.inject(TitulaireService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const titulaire: ITitulaire = { id: 456 };

        activatedRoute.data = of({ titulaire });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(titulaire));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const titulaire = { id: 123 };
        spyOn(titulaireService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ titulaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: titulaire }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(titulaireService.update).toHaveBeenCalledWith(titulaire);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const titulaire = new Titulaire();
        spyOn(titulaireService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ titulaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: titulaire }));
        saveSubject.complete();

        // THEN
        expect(titulaireService.create).toHaveBeenCalledWith(titulaire);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const titulaire = { id: 123 };
        spyOn(titulaireService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ titulaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(titulaireService.update).toHaveBeenCalledWith(titulaire);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

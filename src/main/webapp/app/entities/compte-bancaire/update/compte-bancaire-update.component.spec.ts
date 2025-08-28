jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { CompteBancaireService } from '../service/compte-bancaire.service';
import { ICompteBancaire, CompteBancaire } from '../compte-bancaire.model';

import { CompteBancaireUpdateComponent } from './compte-bancaire-update.component';

describe('Component Tests', () => {
  describe('CompteBancaire Management Update Component', () => {
    let comp: CompteBancaireUpdateComponent;
    let fixture: ComponentFixture<CompteBancaireUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let compteBancaireService: CompteBancaireService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [CompteBancaireUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(CompteBancaireUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(CompteBancaireUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      compteBancaireService = TestBed.inject(CompteBancaireService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const compteBancaire: ICompteBancaire = { id: 456 };

        activatedRoute.data = of({ compteBancaire });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(compteBancaire));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const compteBancaire = { id: 123 };
        spyOn(compteBancaireService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ compteBancaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: compteBancaire }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(compteBancaireService.update).toHaveBeenCalledWith(compteBancaire);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const compteBancaire = new CompteBancaire();
        spyOn(compteBancaireService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ compteBancaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: compteBancaire }));
        saveSubject.complete();

        // THEN
        expect(compteBancaireService.create).toHaveBeenCalledWith(compteBancaire);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const compteBancaire = { id: 123 };
        spyOn(compteBancaireService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ compteBancaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(compteBancaireService.update).toHaveBeenCalledWith(compteBancaire);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

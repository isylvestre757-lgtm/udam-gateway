jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { TarificationForfaitaireService } from '../service/tarification-forfaitaire.service';
import { ITarificationForfaitaire, TarificationForfaitaire } from '../tarification-forfaitaire.model';

import { TarificationForfaitaireUpdateComponent } from './tarification-forfaitaire-update.component';

describe('Component Tests', () => {
  describe('TarificationForfaitaire Management Update Component', () => {
    let comp: TarificationForfaitaireUpdateComponent;
    let fixture: ComponentFixture<TarificationForfaitaireUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let tarificationForfaitaireService: TarificationForfaitaireService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TarificationForfaitaireUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(TarificationForfaitaireUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(TarificationForfaitaireUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      tarificationForfaitaireService = TestBed.inject(TarificationForfaitaireService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const tarificationForfaitaire: ITarificationForfaitaire = { id: 456 };

        activatedRoute.data = of({ tarificationForfaitaire });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(tarificationForfaitaire));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const tarificationForfaitaire = { id: 123 };
        spyOn(tarificationForfaitaireService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ tarificationForfaitaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: tarificationForfaitaire }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(tarificationForfaitaireService.update).toHaveBeenCalledWith(tarificationForfaitaire);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const tarificationForfaitaire = new TarificationForfaitaire();
        spyOn(tarificationForfaitaireService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ tarificationForfaitaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: tarificationForfaitaire }));
        saveSubject.complete();

        // THEN
        expect(tarificationForfaitaireService.create).toHaveBeenCalledWith(tarificationForfaitaire);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const tarificationForfaitaire = { id: 123 };
        spyOn(tarificationForfaitaireService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ tarificationForfaitaire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(tarificationForfaitaireService.update).toHaveBeenCalledWith(tarificationForfaitaire);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

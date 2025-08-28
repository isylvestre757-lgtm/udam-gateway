jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { CarteService } from '../service/carte.service';
import { ICarte, Carte } from '../carte.model';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import { BeneficiaireService } from 'app/entities/beneficiaire/service/beneficiaire.service';

import { CarteUpdateComponent } from './carte-update.component';

describe('Component Tests', () => {
  describe('Carte Management Update Component', () => {
    let comp: CarteUpdateComponent;
    let fixture: ComponentFixture<CarteUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let carteService: CarteService;
    let beneficiaireService: BeneficiaireService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [CarteUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(CarteUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(CarteUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      carteService = TestBed.inject(CarteService);
      beneficiaireService = TestBed.inject(BeneficiaireService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call Beneficiaire query and add missing value', () => {
        const carte: ICarte = { id: 456 };
        const beneficiaire: IBeneficiaire = { id: 40945 };
        carte.beneficiaire = beneficiaire;

        const beneficiaireCollection: IBeneficiaire[] = [{ id: 16703 }];
        spyOn(beneficiaireService, 'query').and.returnValue(of(new HttpResponse({ body: beneficiaireCollection })));
        const additionalBeneficiaires = [beneficiaire];
        const expectedCollection: IBeneficiaire[] = [...additionalBeneficiaires, ...beneficiaireCollection];
        spyOn(beneficiaireService, 'addBeneficiaireToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ carte });
        comp.ngOnInit();

        expect(beneficiaireService.query).toHaveBeenCalled();
        expect(beneficiaireService.addBeneficiaireToCollectionIfMissing).toHaveBeenCalledWith(
          beneficiaireCollection,
          ...additionalBeneficiaires
        );
        expect(comp.beneficiairesSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const carte: ICarte = { id: 456 };
        const beneficiaire: IBeneficiaire = { id: 70626 };
        carte.beneficiaire = beneficiaire;

        activatedRoute.data = of({ carte });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(carte));
        expect(comp.beneficiairesSharedCollection).toContain(beneficiaire);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const carte = { id: 123 };
        spyOn(carteService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ carte });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: carte }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(carteService.update).toHaveBeenCalledWith(carte);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const carte = new Carte();
        spyOn(carteService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ carte });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: carte }));
        saveSubject.complete();

        // THEN
        expect(carteService.create).toHaveBeenCalledWith(carte);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const carte = { id: 123 };
        spyOn(carteService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ carte });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(carteService.update).toHaveBeenCalledWith(carte);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackBeneficiaireById', () => {
        it('Should return tracked Beneficiaire primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackBeneficiaireById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

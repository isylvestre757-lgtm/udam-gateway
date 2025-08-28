jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { BonPharmacieService } from '../service/bon-pharmacie.service';
import { IBonPharmacie, BonPharmacie } from '../bon-pharmacie.model';
import { IPharmacie } from 'app/entities/pharmacie/pharmacie.model';
import { PharmacieService } from 'app/entities/pharmacie/service/pharmacie.service';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import { BeneficiaireService } from 'app/entities/beneficiaire/service/beneficiaire.service';

import { BonPharmacieUpdateComponent } from './bon-pharmacie-update.component';

describe('Component Tests', () => {
  describe('BonPharmacie Management Update Component', () => {
    let comp: BonPharmacieUpdateComponent;
    let fixture: ComponentFixture<BonPharmacieUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let bonPharmacieService: BonPharmacieService;
    let pharmacieService: PharmacieService;
    let beneficiaireService: BeneficiaireService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [BonPharmacieUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(BonPharmacieUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(BonPharmacieUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      bonPharmacieService = TestBed.inject(BonPharmacieService);
      pharmacieService = TestBed.inject(PharmacieService);
      beneficiaireService = TestBed.inject(BeneficiaireService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call Pharmacie query and add missing value', () => {
        const bonPharmacie: IBonPharmacie = { id: 456 };
        const pharmacie: IPharmacie = { id: 48275 };
        bonPharmacie.pharmacie = pharmacie;

        const pharmacieCollection: IPharmacie[] = [{ id: 17490 }];
        spyOn(pharmacieService, 'query').and.returnValue(of(new HttpResponse({ body: pharmacieCollection })));
        const additionalPharmacies = [pharmacie];
        const expectedCollection: IPharmacie[] = [...additionalPharmacies, ...pharmacieCollection];
        spyOn(pharmacieService, 'addPharmacieToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ bonPharmacie });
        comp.ngOnInit();

        expect(pharmacieService.query).toHaveBeenCalled();
        expect(pharmacieService.addPharmacieToCollectionIfMissing).toHaveBeenCalledWith(pharmacieCollection, ...additionalPharmacies);
        expect(comp.pharmaciesSharedCollection).toEqual(expectedCollection);
      });

      it('Should call Beneficiaire query and add missing value', () => {
        const bonPharmacie: IBonPharmacie = { id: 456 };
        const beneficiaire: IBeneficiaire = { id: 9777 };
        bonPharmacie.beneficiaire = beneficiaire;

        const beneficiaireCollection: IBeneficiaire[] = [{ id: 87187 }];
        spyOn(beneficiaireService, 'query').and.returnValue(of(new HttpResponse({ body: beneficiaireCollection })));
        const additionalBeneficiaires = [beneficiaire];
        const expectedCollection: IBeneficiaire[] = [...additionalBeneficiaires, ...beneficiaireCollection];
        spyOn(beneficiaireService, 'addBeneficiaireToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ bonPharmacie });
        comp.ngOnInit();

        expect(beneficiaireService.query).toHaveBeenCalled();
        expect(beneficiaireService.addBeneficiaireToCollectionIfMissing).toHaveBeenCalledWith(
          beneficiaireCollection,
          ...additionalBeneficiaires
        );
        expect(comp.beneficiairesSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const bonPharmacie: IBonPharmacie = { id: 456 };
        const pharmacie: IPharmacie = { id: 96079 };
        bonPharmacie.pharmacie = pharmacie;
        const beneficiaire: IBeneficiaire = { id: 94946 };
        bonPharmacie.beneficiaire = beneficiaire;

        activatedRoute.data = of({ bonPharmacie });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(bonPharmacie));
        expect(comp.pharmaciesSharedCollection).toContain(pharmacie);
        expect(comp.beneficiairesSharedCollection).toContain(beneficiaire);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const bonPharmacie = { id: 123 };
        spyOn(bonPharmacieService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ bonPharmacie });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: bonPharmacie }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(bonPharmacieService.update).toHaveBeenCalledWith(bonPharmacie);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const bonPharmacie = new BonPharmacie();
        spyOn(bonPharmacieService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ bonPharmacie });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: bonPharmacie }));
        saveSubject.complete();

        // THEN
        expect(bonPharmacieService.create).toHaveBeenCalledWith(bonPharmacie);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const bonPharmacie = { id: 123 };
        spyOn(bonPharmacieService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ bonPharmacie });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(bonPharmacieService.update).toHaveBeenCalledWith(bonPharmacie);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackPharmacieById', () => {
        it('Should return tracked Pharmacie primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackPharmacieById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });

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

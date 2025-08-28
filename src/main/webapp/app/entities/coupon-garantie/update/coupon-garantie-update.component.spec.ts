jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { CouponGarantieService } from '../service/coupon-garantie.service';
import { ICouponGarantie, CouponGarantie } from '../coupon-garantie.model';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import { BeneficiaireService } from 'app/entities/beneficiaire/service/beneficiaire.service';

import { CouponGarantieUpdateComponent } from './coupon-garantie-update.component';

describe('Component Tests', () => {
  describe('CouponGarantie Management Update Component', () => {
    let comp: CouponGarantieUpdateComponent;
    let fixture: ComponentFixture<CouponGarantieUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let couponGarantieService: CouponGarantieService;
    let beneficiaireService: BeneficiaireService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [CouponGarantieUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(CouponGarantieUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(CouponGarantieUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      couponGarantieService = TestBed.inject(CouponGarantieService);
      beneficiaireService = TestBed.inject(BeneficiaireService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call Beneficiaire query and add missing value', () => {
        const couponGarantie: ICouponGarantie = { id: 456 };
        const beneficiaire: IBeneficiaire = { id: 73379 };
        couponGarantie.beneficiaire = beneficiaire;

        const beneficiaireCollection: IBeneficiaire[] = [{ id: 61990 }];
        spyOn(beneficiaireService, 'query').and.returnValue(of(new HttpResponse({ body: beneficiaireCollection })));
        const additionalBeneficiaires = [beneficiaire];
        const expectedCollection: IBeneficiaire[] = [...additionalBeneficiaires, ...beneficiaireCollection];
        spyOn(beneficiaireService, 'addBeneficiaireToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ couponGarantie });
        comp.ngOnInit();

        expect(beneficiaireService.query).toHaveBeenCalled();
        expect(beneficiaireService.addBeneficiaireToCollectionIfMissing).toHaveBeenCalledWith(
          beneficiaireCollection,
          ...additionalBeneficiaires
        );
        expect(comp.beneficiairesSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const couponGarantie: ICouponGarantie = { id: 456 };
        const beneficiaire: IBeneficiaire = { id: 18370 };
        couponGarantie.beneficiaire = beneficiaire;

        activatedRoute.data = of({ couponGarantie });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(couponGarantie));
        expect(comp.beneficiairesSharedCollection).toContain(beneficiaire);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const couponGarantie = { id: 123 };
        spyOn(couponGarantieService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ couponGarantie });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: couponGarantie }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(couponGarantieService.update).toHaveBeenCalledWith(couponGarantie);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const couponGarantie = new CouponGarantie();
        spyOn(couponGarantieService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ couponGarantie });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: couponGarantie }));
        saveSubject.complete();

        // THEN
        expect(couponGarantieService.create).toHaveBeenCalledWith(couponGarantie);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const couponGarantie = { id: 123 };
        spyOn(couponGarantieService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ couponGarantie });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(couponGarantieService.update).toHaveBeenCalledWith(couponGarantie);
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

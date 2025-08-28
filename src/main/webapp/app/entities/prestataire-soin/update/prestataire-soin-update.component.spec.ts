jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { PrestataireSoinService } from '../service/prestataire-soin.service';
import { IPrestataireSoin, PrestataireSoin } from '../prestataire-soin.model';
import { IProfilPrestataire } from 'app/entities/profil-prestataire/profil-prestataire.model';
import { ProfilPrestataireService } from 'app/entities/profil-prestataire/service/profil-prestataire.service';

import { PrestataireSoinUpdateComponent } from './prestataire-soin-update.component';

describe('Component Tests', () => {
  describe('PrestataireSoin Management Update Component', () => {
    let comp: PrestataireSoinUpdateComponent;
    let fixture: ComponentFixture<PrestataireSoinUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let prestataireSoinService: PrestataireSoinService;
    let profilPrestataireService: ProfilPrestataireService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [PrestataireSoinUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(PrestataireSoinUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(PrestataireSoinUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      prestataireSoinService = TestBed.inject(PrestataireSoinService);
      profilPrestataireService = TestBed.inject(ProfilPrestataireService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call ProfilPrestataire query and add missing value', () => {
        const prestataireSoin: IPrestataireSoin = { id: 456 };
        const profilPrestatire: IProfilPrestataire = { id: 13680 };
        prestataireSoin.profilPrestatire = profilPrestatire;

        const profilPrestataireCollection: IProfilPrestataire[] = [{ id: 60879 }];
        spyOn(profilPrestataireService, 'query').and.returnValue(of(new HttpResponse({ body: profilPrestataireCollection })));
        const additionalProfilPrestataires = [profilPrestatire];
        const expectedCollection: IProfilPrestataire[] = [...additionalProfilPrestataires, ...profilPrestataireCollection];
        spyOn(profilPrestataireService, 'addProfilPrestataireToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ prestataireSoin });
        comp.ngOnInit();

        expect(profilPrestataireService.query).toHaveBeenCalled();
        expect(profilPrestataireService.addProfilPrestataireToCollectionIfMissing).toHaveBeenCalledWith(
          profilPrestataireCollection,
          ...additionalProfilPrestataires
        );
        expect(comp.profilPrestatairesSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const prestataireSoin: IPrestataireSoin = { id: 456 };
        const profilPrestatire: IProfilPrestataire = { id: 13610 };
        prestataireSoin.profilPrestatire = profilPrestatire;

        activatedRoute.data = of({ prestataireSoin });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(prestataireSoin));
        expect(comp.profilPrestatairesSharedCollection).toContain(profilPrestatire);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const prestataireSoin = { id: 123 };
        spyOn(prestataireSoinService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ prestataireSoin });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: prestataireSoin }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(prestataireSoinService.update).toHaveBeenCalledWith(prestataireSoin);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const prestataireSoin = new PrestataireSoin();
        spyOn(prestataireSoinService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ prestataireSoin });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: prestataireSoin }));
        saveSubject.complete();

        // THEN
        expect(prestataireSoinService.create).toHaveBeenCalledWith(prestataireSoin);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const prestataireSoin = { id: 123 };
        spyOn(prestataireSoinService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ prestataireSoin });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(prestataireSoinService.update).toHaveBeenCalledWith(prestataireSoin);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });

    describe('Tracking relationships identifiers', () => {
      describe('trackProfilPrestataireById', () => {
        it('Should return tracked ProfilPrestataire primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackProfilPrestataireById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

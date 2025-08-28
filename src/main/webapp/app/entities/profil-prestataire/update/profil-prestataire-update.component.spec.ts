jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { ProfilPrestataireService } from '../service/profil-prestataire.service';
import { IProfilPrestataire, ProfilPrestataire } from '../profil-prestataire.model';

import { ProfilPrestataireUpdateComponent } from './profil-prestataire-update.component';

describe('Component Tests', () => {
  describe('ProfilPrestataire Management Update Component', () => {
    let comp: ProfilPrestataireUpdateComponent;
    let fixture: ComponentFixture<ProfilPrestataireUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let profilPrestataireService: ProfilPrestataireService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [ProfilPrestataireUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(ProfilPrestataireUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(ProfilPrestataireUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      profilPrestataireService = TestBed.inject(ProfilPrestataireService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const profilPrestataire: IProfilPrestataire = { id: 456 };

        activatedRoute.data = of({ profilPrestataire });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(profilPrestataire));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const profilPrestataire = { id: 123 };
        spyOn(profilPrestataireService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ profilPrestataire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: profilPrestataire }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(profilPrestataireService.update).toHaveBeenCalledWith(profilPrestataire);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const profilPrestataire = new ProfilPrestataire();
        spyOn(profilPrestataireService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ profilPrestataire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: profilPrestataire }));
        saveSubject.complete();

        // THEN
        expect(profilPrestataireService.create).toHaveBeenCalledWith(profilPrestataire);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const profilPrestataire = { id: 123 };
        spyOn(profilPrestataireService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ profilPrestataire });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(profilPrestataireService.update).toHaveBeenCalledWith(profilPrestataire);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

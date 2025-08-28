jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { TransfertService } from '../service/transfert.service';
import { ITransfert, Transfert } from '../transfert.model';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import { BeneficiaireService } from 'app/entities/beneficiaire/service/beneficiaire.service';
import { IGroupe } from 'app/entities/groupe/groupe.model';
import { GroupeService } from 'app/entities/groupe/service/groupe.service';

import { TransfertUpdateComponent } from './transfert-update.component';

describe('Component Tests', () => {
  describe('Transfert Management Update Component', () => {
    let comp: TransfertUpdateComponent;
    let fixture: ComponentFixture<TransfertUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let transfertService: TransfertService;
    let beneficiaireService: BeneficiaireService;
    let groupeService: GroupeService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TransfertUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(TransfertUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(TransfertUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      transfertService = TestBed.inject(TransfertService);
      beneficiaireService = TestBed.inject(BeneficiaireService);
      groupeService = TestBed.inject(GroupeService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should call Beneficiaire query and add missing value', () => {
        const transfert: ITransfert = { id: 456 };
        const beneficiaire: IBeneficiaire = { id: 43573 };
        transfert.beneficiaire = beneficiaire;

        const beneficiaireCollection: IBeneficiaire[] = [{ id: 28005 }];
        spyOn(beneficiaireService, 'query').and.returnValue(of(new HttpResponse({ body: beneficiaireCollection })));
        const additionalBeneficiaires = [beneficiaire];
        const expectedCollection: IBeneficiaire[] = [...additionalBeneficiaires, ...beneficiaireCollection];
        spyOn(beneficiaireService, 'addBeneficiaireToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ transfert });
        comp.ngOnInit();

        expect(beneficiaireService.query).toHaveBeenCalled();
        expect(beneficiaireService.addBeneficiaireToCollectionIfMissing).toHaveBeenCalledWith(
          beneficiaireCollection,
          ...additionalBeneficiaires
        );
        expect(comp.beneficiairesSharedCollection).toEqual(expectedCollection);
      });

      it('Should call Groupe query and add missing value', () => {
        const transfert: ITransfert = { id: 456 };
        const groupe: IGroupe = { id: 31801 };
        transfert.groupe = groupe;

        const groupeCollection: IGroupe[] = [{ id: 80669 }];
        spyOn(groupeService, 'query').and.returnValue(of(new HttpResponse({ body: groupeCollection })));
        const additionalGroupes = [groupe];
        const expectedCollection: IGroupe[] = [...additionalGroupes, ...groupeCollection];
        spyOn(groupeService, 'addGroupeToCollectionIfMissing').and.returnValue(expectedCollection);

        activatedRoute.data = of({ transfert });
        comp.ngOnInit();

        expect(groupeService.query).toHaveBeenCalled();
        expect(groupeService.addGroupeToCollectionIfMissing).toHaveBeenCalledWith(groupeCollection, ...additionalGroupes);
        expect(comp.groupesSharedCollection).toEqual(expectedCollection);
      });

      it('Should update editForm', () => {
        const transfert: ITransfert = { id: 456 };
        const beneficiaire: IBeneficiaire = { id: 92206 };
        transfert.beneficiaire = beneficiaire;
        const groupe: IGroupe = { id: 14472 };
        transfert.groupe = groupe;

        activatedRoute.data = of({ transfert });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(transfert));
        expect(comp.beneficiairesSharedCollection).toContain(beneficiaire);
        expect(comp.groupesSharedCollection).toContain(groupe);
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const transfert = { id: 123 };
        spyOn(transfertService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ transfert });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: transfert }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(transfertService.update).toHaveBeenCalledWith(transfert);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const transfert = new Transfert();
        spyOn(transfertService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ transfert });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: transfert }));
        saveSubject.complete();

        // THEN
        expect(transfertService.create).toHaveBeenCalledWith(transfert);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const transfert = { id: 123 };
        spyOn(transfertService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ transfert });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(transfertService.update).toHaveBeenCalledWith(transfert);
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

      describe('trackGroupeById', () => {
        it('Should return tracked Groupe primary key', () => {
          const entity = { id: 123 };
          const trackResult = comp.trackGroupeById(0, entity);
          expect(trackResult).toEqual(entity.id);
        });
      });
    });
  });
});

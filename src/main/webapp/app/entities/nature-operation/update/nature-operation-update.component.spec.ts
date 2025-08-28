jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { NatureOperationService } from '../service/nature-operation.service';
import { INatureOperation, NatureOperation } from '../nature-operation.model';

import { NatureOperationUpdateComponent } from './nature-operation-update.component';

describe('Component Tests', () => {
  describe('NatureOperation Management Update Component', () => {
    let comp: NatureOperationUpdateComponent;
    let fixture: ComponentFixture<NatureOperationUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let natureOperationService: NatureOperationService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [NatureOperationUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(NatureOperationUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(NatureOperationUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      natureOperationService = TestBed.inject(NatureOperationService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const natureOperation: INatureOperation = { id: 456 };

        activatedRoute.data = of({ natureOperation });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(natureOperation));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const natureOperation = { id: 123 };
        spyOn(natureOperationService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ natureOperation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: natureOperation }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(natureOperationService.update).toHaveBeenCalledWith(natureOperation);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const natureOperation = new NatureOperation();
        spyOn(natureOperationService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ natureOperation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: natureOperation }));
        saveSubject.complete();

        // THEN
        expect(natureOperationService.create).toHaveBeenCalledWith(natureOperation);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const natureOperation = { id: 123 };
        spyOn(natureOperationService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ natureOperation });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(natureOperationService.update).toHaveBeenCalledWith(natureOperation);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

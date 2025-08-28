jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { TableValeurService } from '../service/table-valeur.service';
import { ITableValeur, TableValeur } from '../table-valeur.model';

import { TableValeurUpdateComponent } from './table-valeur-update.component';

describe('Component Tests', () => {
  describe('TableValeur Management Update Component', () => {
    let comp: TableValeurUpdateComponent;
    let fixture: ComponentFixture<TableValeurUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let tableValeurService: TableValeurService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TableValeurUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(TableValeurUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(TableValeurUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      tableValeurService = TestBed.inject(TableValeurService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const tableValeur: ITableValeur = { id: 456 };

        activatedRoute.data = of({ tableValeur });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(tableValeur));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const tableValeur = { id: 123 };
        spyOn(tableValeurService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ tableValeur });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: tableValeur }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(tableValeurService.update).toHaveBeenCalledWith(tableValeur);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const tableValeur = new TableValeur();
        spyOn(tableValeurService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ tableValeur });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: tableValeur }));
        saveSubject.complete();

        // THEN
        expect(tableValeurService.create).toHaveBeenCalledWith(tableValeur);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const tableValeur = { id: 123 };
        spyOn(tableValeurService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ tableValeur });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(tableValeurService.update).toHaveBeenCalledWith(tableValeur);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

jest.mock('@angular/router');

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of, Subject } from 'rxjs';

import { JournalService } from '../service/journal.service';
import { IJournal, Journal } from '../journal.model';

import { JournalUpdateComponent } from './journal-update.component';

describe('Component Tests', () => {
  describe('Journal Management Update Component', () => {
    let comp: JournalUpdateComponent;
    let fixture: ComponentFixture<JournalUpdateComponent>;
    let activatedRoute: ActivatedRoute;
    let journalService: JournalService;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [JournalUpdateComponent],
        providers: [FormBuilder, ActivatedRoute],
      })
        .overrideTemplate(JournalUpdateComponent, '')
        .compileComponents();

      fixture = TestBed.createComponent(JournalUpdateComponent);
      activatedRoute = TestBed.inject(ActivatedRoute);
      journalService = TestBed.inject(JournalService);

      comp = fixture.componentInstance;
    });

    describe('ngOnInit', () => {
      it('Should update editForm', () => {
        const journal: IJournal = { id: 456 };

        activatedRoute.data = of({ journal });
        comp.ngOnInit();

        expect(comp.editForm.value).toEqual(expect.objectContaining(journal));
      });
    });

    describe('save', () => {
      it('Should call update service on save for existing entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const journal = { id: 123 };
        spyOn(journalService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ journal });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: journal }));
        saveSubject.complete();

        // THEN
        expect(comp.previousState).toHaveBeenCalled();
        expect(journalService.update).toHaveBeenCalledWith(journal);
        expect(comp.isSaving).toEqual(false);
      });

      it('Should call create service on save for new entity', () => {
        // GIVEN
        const saveSubject = new Subject();
        const journal = new Journal();
        spyOn(journalService, 'create').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ journal });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.next(new HttpResponse({ body: journal }));
        saveSubject.complete();

        // THEN
        expect(journalService.create).toHaveBeenCalledWith(journal);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).toHaveBeenCalled();
      });

      it('Should set isSaving to false on error', () => {
        // GIVEN
        const saveSubject = new Subject();
        const journal = { id: 123 };
        spyOn(journalService, 'update').and.returnValue(saveSubject);
        spyOn(comp, 'previousState');
        activatedRoute.data = of({ journal });
        comp.ngOnInit();

        // WHEN
        comp.save();
        expect(comp.isSaving).toEqual(true);
        saveSubject.error('This is an error!');

        // THEN
        expect(journalService.update).toHaveBeenCalledWith(journal);
        expect(comp.isSaving).toEqual(false);
        expect(comp.previousState).not.toHaveBeenCalled();
      });
    });
  });
});

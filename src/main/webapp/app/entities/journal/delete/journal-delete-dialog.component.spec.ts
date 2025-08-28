jest.mock('@ng-bootstrap/ng-bootstrap');

import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { JournalService } from '../service/journal.service';

import { JournalDeleteDialogComponent } from './journal-delete-dialog.component';

describe('Component Tests', () => {
  describe('Journal Management Delete Component', () => {
    let comp: JournalDeleteDialogComponent;
    let fixture: ComponentFixture<JournalDeleteDialogComponent>;
    let service: JournalService;
    let mockActiveModal: NgbActiveModal;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [JournalDeleteDialogComponent],
        providers: [NgbActiveModal],
      })
        .overrideTemplate(JournalDeleteDialogComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(JournalDeleteDialogComponent);
      comp = fixture.componentInstance;
      service = TestBed.inject(JournalService);
      mockActiveModal = TestBed.inject(NgbActiveModal);
    });

    describe('confirmDelete', () => {
      it('Should call delete service on confirmDelete', inject(
        [],
        fakeAsync(() => {
          // GIVEN
          spyOn(service, 'delete').and.returnValue(of({}));

          // WHEN
          comp.confirmDelete(123);
          tick();

          // THEN
          expect(service.delete).toHaveBeenCalledWith(123);
          expect(mockActiveModal.close).toHaveBeenCalledWith('deleted');
        })
      ));

      it('Should not call delete service on clear', () => {
        // GIVEN
        spyOn(service, 'delete');

        // WHEN
        comp.cancel();

        // THEN
        expect(service.delete).not.toHaveBeenCalled();
        expect(mockActiveModal.close).not.toHaveBeenCalled();
        expect(mockActiveModal.dismiss).toHaveBeenCalled();
      });
    });
  });
});

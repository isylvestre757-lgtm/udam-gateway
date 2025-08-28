jest.mock('@ng-bootstrap/ng-bootstrap');

import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { AccountCotisationService } from '../service/account-cotisation.service';

import { AccountCotisationDeleteDialogComponent } from './account-cotisation-delete-dialog.component';

describe('Component Tests', () => {
  describe('AccountCotisation Management Delete Component', () => {
    let comp: AccountCotisationDeleteDialogComponent;
    let fixture: ComponentFixture<AccountCotisationDeleteDialogComponent>;
    let service: AccountCotisationService;
    let mockActiveModal: NgbActiveModal;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [AccountCotisationDeleteDialogComponent],
        providers: [NgbActiveModal],
      })
        .overrideTemplate(AccountCotisationDeleteDialogComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(AccountCotisationDeleteDialogComponent);
      comp = fixture.componentInstance;
      service = TestBed.inject(AccountCotisationService);
      mockActiveModal = TestBed.inject(NgbActiveModal);
    });

    describe('confirmDelete', () => {
      it('Should call delete service on confirmDelete', inject(
        [],
        fakeAsync(() => {
          // GIVEN
          jest.spyOn(service, 'delete').mockReturnValue(of(new HttpResponse({})));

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
        jest.spyOn(service, 'delete');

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

jest.mock('@ng-bootstrap/ng-bootstrap');

import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { TableValeurService } from '../service/table-valeur.service';

import { TableValeurDeleteDialogComponent } from './table-valeur-delete-dialog.component';

describe('Component Tests', () => {
  describe('TableValeur Management Delete Component', () => {
    let comp: TableValeurDeleteDialogComponent;
    let fixture: ComponentFixture<TableValeurDeleteDialogComponent>;
    let service: TableValeurService;
    let mockActiveModal: NgbActiveModal;

    beforeEach(() => {
      TestBed.configureTestingModule({
        imports: [HttpClientTestingModule],
        declarations: [TableValeurDeleteDialogComponent],
        providers: [NgbActiveModal],
      })
        .overrideTemplate(TableValeurDeleteDialogComponent, '')
        .compileComponents();
      fixture = TestBed.createComponent(TableValeurDeleteDialogComponent);
      comp = fixture.componentInstance;
      service = TestBed.inject(TableValeurService);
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

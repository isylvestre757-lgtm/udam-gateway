import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IIntervalle } from '../intervalle.model';
import { IntervalleService } from '../service/intervalle.service';

@Component({
  templateUrl: './intervalle-delete-dialog.component.html',
})
export class IntervalleDeleteDialogComponent {
  intervalle?: IIntervalle;

  constructor(protected intervalleService: IntervalleService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.intervalleService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

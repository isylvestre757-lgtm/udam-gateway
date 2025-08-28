import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ICarte } from '../carte.model';
import { CarteService } from '../service/carte.service';

@Component({
  templateUrl: './carte-delete-dialog.component.html',
})
export class CarteDeleteDialogComponent {
  carte?: ICarte;

  constructor(protected carteService: CarteService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.carteService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

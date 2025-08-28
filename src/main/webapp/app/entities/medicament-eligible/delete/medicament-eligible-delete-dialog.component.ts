import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IMedicamentEligible } from '../medicament-eligible.model';
import { MedicamentEligibleService } from '../service/medicament-eligible.service';

@Component({
  templateUrl: './medicament-eligible-delete-dialog.component.html',
})
export class MedicamentEligibleDeleteDialogComponent {
  medicamentEligible?: IMedicamentEligible;

  constructor(protected medicamentEligibleService: MedicamentEligibleService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.medicamentEligibleService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

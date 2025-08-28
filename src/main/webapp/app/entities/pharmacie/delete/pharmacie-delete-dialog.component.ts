import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IPharmacie } from '../pharmacie.model';
import { PharmacieService } from '../service/pharmacie.service';

@Component({
  templateUrl: './pharmacie-delete-dialog.component.html',
})
export class PharmacieDeleteDialogComponent {
  pharmacie?: IPharmacie;

  constructor(protected pharmacieService: PharmacieService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.pharmacieService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

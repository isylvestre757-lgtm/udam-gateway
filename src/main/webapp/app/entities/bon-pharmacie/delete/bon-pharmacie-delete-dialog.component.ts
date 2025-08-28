import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IBonPharmacie } from '../bon-pharmacie.model';
import { BonPharmacieService } from '../service/bon-pharmacie.service';

@Component({
  templateUrl: './bon-pharmacie-delete-dialog.component.html',
})
export class BonPharmacieDeleteDialogComponent {
  bonPharmacie?: IBonPharmacie;

  constructor(protected bonPharmacieService: BonPharmacieService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.bonPharmacieService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

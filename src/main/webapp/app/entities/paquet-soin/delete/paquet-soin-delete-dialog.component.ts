import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IPaquetSoin } from '../paquet-soin.model';
import { PaquetSoinService } from '../service/paquet-soin.service';

@Component({
  templateUrl: './paquet-soin-delete-dialog.component.html',
})
export class PaquetSoinDeleteDialogComponent {
  paquetSoin?: IPaquetSoin;

  constructor(protected paquetSoinService: PaquetSoinService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.paquetSoinService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

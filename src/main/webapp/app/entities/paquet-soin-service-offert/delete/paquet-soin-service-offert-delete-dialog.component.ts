import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IPaquetSoinServiceOffert } from '../paquet-soin-service-offert.model';
import { PaquetSoinServiceOffertService } from '../service/paquet-soin-service-offert.service';

@Component({
  templateUrl: './paquet-soin-service-offert-delete-dialog.component.html',
})
export class PaquetSoinServiceOffertDeleteDialogComponent {
  paquetSoinServiceOffert?: IPaquetSoinServiceOffert;

  constructor(protected paquetSoinServiceOffertService: PaquetSoinServiceOffertService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.paquetSoinServiceOffertService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

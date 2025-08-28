import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IPrestataireSoin } from '../prestataire-soin.model';
import { PrestataireSoinService } from '../service/prestataire-soin.service';

@Component({
  templateUrl: './prestataire-soin-delete-dialog.component.html',
})
export class PrestataireSoinDeleteDialogComponent {
  prestataireSoin?: IPrestataireSoin;

  constructor(protected prestataireSoinService: PrestataireSoinService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.prestataireSoinService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

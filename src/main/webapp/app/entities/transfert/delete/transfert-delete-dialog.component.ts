import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITransfert } from '../transfert.model';
import { TransfertService } from '../service/transfert.service';

@Component({
  templateUrl: './transfert-delete-dialog.component.html',
})
export class TransfertDeleteDialogComponent {
  transfert?: ITransfert;

  constructor(protected transfertService: TransfertService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.transfertService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

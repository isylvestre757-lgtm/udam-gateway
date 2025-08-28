import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IForfait } from '../forfait.model';
import { ForfaitService } from '../service/forfait.service';

@Component({
  templateUrl: './forfait-delete-dialog.component.html',
})
export class ForfaitDeleteDialogComponent {
  forfait?: IForfait;

  constructor(protected forfaitService: ForfaitService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.forfaitService.SuppressionLogic(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

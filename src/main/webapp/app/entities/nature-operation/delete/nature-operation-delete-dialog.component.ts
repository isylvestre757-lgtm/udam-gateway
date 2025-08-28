import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { INatureOperation } from '../nature-operation.model';
import { NatureOperationService } from '../service/nature-operation.service';

@Component({
  templateUrl: './nature-operation-delete-dialog.component.html',
})
export class NatureOperationDeleteDialogComponent {
  natureOperation?: INatureOperation;

  constructor(protected natureOperationService: NatureOperationService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.natureOperationService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { INatureOperation } from './model/nature-operation.model';
import { NatureOperationService } from './nature-operation.service';

@Component({
  selector: 'jhi-nature-operation-delete-dialog',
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

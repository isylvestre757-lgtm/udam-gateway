import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IConvention } from '../convention.model';
import { ConventionService } from '../service/convention.service';

@Component({
  templateUrl: './convention-delete-dialog.component.html',
})
export class ConventionDeleteDialogComponent {
  convention?: IConvention;

  constructor(protected conventionService: ConventionService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.conventionService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

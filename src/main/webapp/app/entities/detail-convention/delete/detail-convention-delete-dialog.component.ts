import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IDetailConvention } from '../detail-convention.model';
import { DetailConventionService } from '../service/detail-convention.service';

@Component({
  templateUrl: './detail-convention-delete-dialog.component.html',
})
export class DetailConventionDeleteDialogComponent {
  detailConvention?: IDetailConvention;

  constructor(protected detailConventionService: DetailConventionService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.detailConventionService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

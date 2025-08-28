import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IDetailVisite } from '../detail-visite.model';
import { DetailVisiteService } from '../service/detail-visite.service';

@Component({
  templateUrl: './detail-visite-delete-dialog.component.html',
})
export class DetailVisiteDeleteDialogComponent {
  detailVisite?: IDetailVisite;

  constructor(protected detailVisiteService: DetailVisiteService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.detailVisiteService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IMutuelle } from '../mutuelle.model';
import { MutuelleService } from '../service/mutuelle.service';

@Component({
  templateUrl: './mutuelle-delete-dialog.component.html',
})
export class MutuelleDeleteDialogComponent {
  mutuelle?: IMutuelle;

  constructor(protected mutuelleService: MutuelleService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.mutuelleService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

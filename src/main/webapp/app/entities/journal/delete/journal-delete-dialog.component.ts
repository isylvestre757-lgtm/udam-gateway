import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IJournal } from '../journal.model';
import { JournalService } from '../service/journal.service';

@Component({
  templateUrl: './journal-delete-dialog.component.html',
})
export class JournalDeleteDialogComponent {
  journal?: IJournal;

  constructor(protected journalService: JournalService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.journalService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

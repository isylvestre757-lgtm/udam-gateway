import { Component } from '@angular/core';

import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { JournalService } from './journal.service';
import { IJournal } from './model/journal.model';

@Component({
  selector: 'jhi-journal-delete-dialog',
  templateUrl: './journal-delete-dialog.component.html',
})
export class JournalDeleteDialogComponent {
  journal?: IJournal;

  constructor(protected journalService: JournalService, public activeModal: NgbActiveModal) {}

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  confirmDelete(journal: IJournal): void {
    if (journal.id) {
      this.journalService.delete(journal.id).subscribe(response => {
        /* this.eventManager.broadcast({
                name: 'journalListModification',
                content: 'Deleted an journal'
            }); */
        this.activeModal.dismiss(true);
      });
    }
  }
}

import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IAccountCotisation } from '../account-cotisation.model';
import { AccountCotisationService } from '../service/account-cotisation.service';

@Component({
  templateUrl: './account-cotisation-delete-dialog.component.html',
})
export class AccountCotisationDeleteDialogComponent {
  accountCotisation?: IAccountCotisation;

  constructor(protected accountCotisationService: AccountCotisationService, protected activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.accountCotisationService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ICompteBancaire } from '../compte-bancaire.model';
import { CompteBancaireService } from '../service/compte-bancaire.service';

@Component({
  templateUrl: './compte-bancaire-delete-dialog.component.html',
})
export class CompteBancaireDeleteDialogComponent {
  compteBancaire?: ICompteBancaire;

  constructor(protected compteBancaireService: CompteBancaireService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.compteBancaireService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

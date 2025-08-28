import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IHistorique } from '../historique.model';
import { HistoriqueService } from '../service/historique.service';

@Component({
  templateUrl: './historique-delete-dialog.component.html',
})
export class HistoriqueDeleteDialogComponent {
  historique?: IHistorique;

  constructor(protected historiqueService: HistoriqueService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.historiqueService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

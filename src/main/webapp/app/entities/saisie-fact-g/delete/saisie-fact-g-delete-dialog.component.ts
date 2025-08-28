import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';

import { SaisieFactGService } from '../service/saisie-fact-g.service';

@Component({
  templateUrl: './saisie-fact-g-delete-dialog.component.html',
})
export class SaisieFactGDeleteDialogComponent {
  saisieFactG?: IFactureGlobale;

  constructor(protected saisieFactGService: SaisieFactGService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.saisieFactGService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';

import { FactGTraiteesService } from '../service/fact-g-traitees.service';

@Component({
  templateUrl: './fact-g-traitees-delete-dialog.component.html',
})
export class FactGTraiteesDeleteDialogComponent {
  factGTraitees?: IFactureGlobale;

  constructor(protected factGTraiteesService: FactGTraiteesService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.factGTraiteesService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITraitementOrdonnance } from '../traitement-ordonnance.model';
import { TraitementOrdonnanceService } from '../service/traitement-ordonnance.service';

@Component({
  templateUrl: './traitement-ordonnance-delete-dialog.component.html',
})
export class TraitementOrdonnanceDeleteDialogComponent {
  traitementOrdonnance?: ITraitementOrdonnance;

  constructor(protected traitementOrdonnanceService: TraitementOrdonnanceService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.traitementOrdonnanceService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

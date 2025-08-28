import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITarificationForfaitaire } from '../tarification-forfaitaire.model';
import { TarificationForfaitaireService } from '../service/tarification-forfaitaire.service';

@Component({
  templateUrl: './tarification-forfaitaire-delete-dialog.component.html',
})
export class TarificationForfaitaireDeleteDialogComponent {
  tarificationForfaitaire?: ITarificationForfaitaire;

  constructor(protected tarificationForfaitaireService: TarificationForfaitaireService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.tarificationForfaitaireService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

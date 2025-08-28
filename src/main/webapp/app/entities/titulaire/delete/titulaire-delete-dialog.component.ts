import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITitulaire } from '../titulaire.model';
import { TitulaireService } from '../service/titulaire.service';

@Component({
  templateUrl: './titulaire-delete-dialog.component.html',
})
export class TitulaireDeleteDialogComponent {
  titulaire?: ITitulaire;

  constructor(protected titulaireService: TitulaireService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.titulaireService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

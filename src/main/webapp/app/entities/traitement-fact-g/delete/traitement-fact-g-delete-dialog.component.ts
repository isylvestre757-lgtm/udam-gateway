import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { TraitementFactGService } from '../service/traitement-fact-g.service';

@Component({
  templateUrl: './traitement-fact-g-delete-dialog.component.html',
})
export class TraitementFactGDeleteDialogComponent {
  traitementFactG?: IFactureGlobale;

  constructor(protected traitementFactGService: TraitementFactGService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.traitementFactGService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

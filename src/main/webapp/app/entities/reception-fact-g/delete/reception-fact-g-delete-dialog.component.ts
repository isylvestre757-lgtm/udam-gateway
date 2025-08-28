import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';

import { ReceptionFactGService } from '../service/reception-fact-g.service';

@Component({
  templateUrl: './reception-fact-g-delete-dialog.component.html',
})
export class ReceptionFactGDeleteDialogComponent {
  receptionFactG?: IFactureGlobale;

  constructor(protected receptionFactGService: ReceptionFactGService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.receptionFactGService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

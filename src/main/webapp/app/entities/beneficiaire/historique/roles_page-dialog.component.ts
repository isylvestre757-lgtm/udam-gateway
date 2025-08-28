import { Component } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { HistoriqueService } from 'app/entities/historique/service/historique.service';

@Component({
  templateUrl: './roles_page-dialog.component.html',
})
export class HistoriqueDialogComponent {
  historique: any;
  emplois: any;

  constructor(protected historiqueService: HistoriqueService, protected activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.historiqueService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

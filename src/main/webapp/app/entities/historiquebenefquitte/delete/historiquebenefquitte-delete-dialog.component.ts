import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IHistoriquebenefquitte } from '../historiquebenefquitte.model';
import { HistoriquebenefquitteService } from '../service/historiquebenefquitte.service';

@Component({
  templateUrl: './historiquebenefquitte-delete-dialog.component.html',
})
export class HistoriquebenefquitteDeleteDialogComponent {
  historiquebenefquitte?: IHistoriquebenefquitte;

  constructor(protected historiquebenefquitteService: HistoriquebenefquitteService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.historiquebenefquitteService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

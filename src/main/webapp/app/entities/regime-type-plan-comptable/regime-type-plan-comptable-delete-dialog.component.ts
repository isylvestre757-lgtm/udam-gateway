import { Component } from '@angular/core';

import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { RegimeTypePlanComptableService } from './regime-type-plan-comptable.service';
import { IRegimeTypePlanComptable } from './regime-type-plan-comptable.model';

@Component({
  selector: 'jhi-regime-type-plan-comptable-delete-dialog',
  templateUrl: './regime-type-plan-comptable-delete-dialog.component.html',
})
export class RegimeTypePlanComptableDeleteDialogComponent {
  regimeTypePlanComptable?: IRegimeTypePlanComptable;

  constructor(protected regimeTypePlanComptableService: RegimeTypePlanComptableService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.regimeTypePlanComptableService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

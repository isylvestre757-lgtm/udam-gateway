import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITypeBeneficiaire } from '../type-beneficiaire.model';
import { TypeBeneficiaireService } from '../service/type-beneficiaire.service';

@Component({
  templateUrl: './type-beneficiaire-delete-dialog.component.html',
})
export class TypeBeneficiaireDeleteDialogComponent {
  typeBeneficiaire?: ITypeBeneficiaire;

  constructor(protected typeBeneficiaireService: TypeBeneficiaireService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.typeBeneficiaireService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

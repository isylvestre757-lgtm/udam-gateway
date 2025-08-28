import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITypeBeneficiairePaquetSoin } from '../type-beneficiaire-paquet-soin.model';
import { TypeBeneficiairePaquetSoinService } from '../service/type-beneficiaire-paquet-soin.service';

@Component({
  templateUrl: './type-beneficiaire-paquet-soin-delete-dialog.component.html',
})
export class typeBeneficiairePaquetSoinDeleteDialogComponent {
  typeBeneficiairePaquetSoin?: ITypeBeneficiairePaquetSoin;

  constructor(protected typeBeneficiairePaquetSoinService: TypeBeneficiairePaquetSoinService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.typeBeneficiairePaquetSoinService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

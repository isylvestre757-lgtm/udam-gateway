import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TypeBeneficiaireForfaitService } from '../service/type-beneficiaire-forfait.service';
import { ITypeBeneficiaireForfait } from '../type-beneficiaire-forfait.model';

@Component({
  templateUrl: './type-beneficiaire-forfait-delete-dialog.component.html',
})
export class typeBeneficiaireForfaitDeleteDialogComponent {
  typeBeneficiaireForfait?: ITypeBeneficiaireForfait;

  constructor(protected typeBeneficiaireForfaitService: TypeBeneficiaireForfaitService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.typeBeneficiaireForfaitService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

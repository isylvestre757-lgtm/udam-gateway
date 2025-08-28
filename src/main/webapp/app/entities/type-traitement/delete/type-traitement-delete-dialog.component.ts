import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITypeTraitement } from '../type-traitement.model';
import { TypeTraitementService } from '../service/type-traitement.service';

@Component({
  templateUrl: './type-traitement-delete-dialog.component.html',
})
export class TypeTraitementDeleteDialogComponent {
  typeTraitement?: ITypeTraitement;

  constructor(protected typeTraitementService: TypeTraitementService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.typeTraitementService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

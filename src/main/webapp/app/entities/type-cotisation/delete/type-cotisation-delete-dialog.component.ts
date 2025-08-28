import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITypeCotisation } from '../type-cotisation.model';
import { TypeCotisationService } from '../service/type-cotisation.service';

@Component({
  templateUrl: './type-cotisation-delete-dialog.component.html',
})
export class TypeCotisationDeleteDialogComponent {
  typeCotisation?: ITypeCotisation;

  constructor(protected typeCotisationService: TypeCotisationService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.typeCotisationService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

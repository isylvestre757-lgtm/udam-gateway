import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITypeGroupe } from '../type-groupe.model';
import { TypeGroupeService } from '../service/type-groupe.service';

@Component({
  templateUrl: './type-groupe-delete-dialog.component.html',
})
export class TypeGroupeDeleteDialogComponent {
  typeGroupe?: ITypeGroupe;

  constructor(protected typeGroupeService: TypeGroupeService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.typeGroupeService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

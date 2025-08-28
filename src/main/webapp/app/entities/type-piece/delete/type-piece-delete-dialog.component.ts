import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { ITypePiece } from '../type-piece.model';
import { TypePieceService } from '../service/type-piece.service';

@Component({
  templateUrl: './type-piece-delete-dialog.component.html',
})
export class TypePieceDeleteDialogComponent {
  typePiece?: ITypePiece;

  constructor(protected typePieceService: TypePieceService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.typePieceService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

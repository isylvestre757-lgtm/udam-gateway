import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ISchemaComptable } from './model/schema-comptable.model';
import { SchemaComptableService } from './schema-comptable.service';

@Component({
  selector: 'jhi-schema-comptable-delete-dialog',
  templateUrl: './schema-comptable-delete-dialog.component.html',
})
export class SchemaComptableDeleteDialogComponent {
  schemaComptable?: ISchemaComptable;

  constructor(protected schemaComptableService: SchemaComptableService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.schemaComptableService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

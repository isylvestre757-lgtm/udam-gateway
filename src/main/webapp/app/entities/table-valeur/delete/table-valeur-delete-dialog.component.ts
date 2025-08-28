import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { TableValeurService } from '../service/table-valeur.service';
import { ITableValeur } from 'app/shared/model/table-valeur.model';

@Component({
  templateUrl: './table-valeur-delete-dialog.component.html',
})
export class TableValeurDeleteDialogComponent {
  tableValeur?: ITableValeur;

  constructor(protected tableValeurService: TableValeurService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.tableValeurService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

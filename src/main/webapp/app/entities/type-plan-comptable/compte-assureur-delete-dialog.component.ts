import { Component } from '@angular/core';

import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ICompteStructure } from '../compte-structure/compte-structure.model';
import { CompteStructureService } from '../compte-structure/compte-structure.service';

@Component({
  selector: 'jhi-compte-assureur-delete-dialog',
  templateUrl: './compte-assureur-delete-dialog.component.html',
})
export class CompteAssureurDeleteDialogComponent {
  compteStructure?: ICompteStructure;

  constructor(protected compteStructureService: CompteStructureService, public activeModal: NgbActiveModal) {}

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  confirmDelete(compteStructure: ICompteStructure): void {
    if (compteStructure.id) {
      this.compteStructureService.delete(compteStructure.id).subscribe(response => {
        response.statusText;
        /* this.eventManager.broadcast({
                    name: 'compteAssureurTypePlanComptableDelete',
                    content: 'Suppréssion compte structure réussie!'
                }); */
        this.activeModal.dismiss(true);
      });
    }
  }
}

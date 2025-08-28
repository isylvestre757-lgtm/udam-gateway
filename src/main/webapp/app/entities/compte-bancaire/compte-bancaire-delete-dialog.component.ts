import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CompteBancaireService } from './compte-bancaire.service';
import { ICompteBancaire } from './model/compte-bancaire.model';

@Component({
  selector: 'jhi-compte-bancaire-delete-dialog',
  templateUrl: './compte-bancaire-delete-dialog.component.html',
})
export class CompteBancaireDeleteDialogComponent {
  compteBancaire?: ICompteBancaire;

  constructor(protected compteBancaireService: CompteBancaireService, public activeModal: NgbActiveModal) {}

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  confirmDelete(compteBancaire: ICompteBancaire): void {
    console.log('!!!!!!!!!!', compteBancaire.id);
    if (compteBancaire.id) {
      this.compteBancaireService.delete(compteBancaire.id).subscribe(response => {
        /* this.eventManager.broadcast({
                    name: 'compteBancaireListModification',
                    content: 'Deleted an compteBancaire'
                }); */
        this.activeModal.dismiss(true);
      });
    }
  }
}

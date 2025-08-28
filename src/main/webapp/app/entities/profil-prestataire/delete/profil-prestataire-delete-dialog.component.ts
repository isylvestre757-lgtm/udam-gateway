import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IProfilPrestataire } from '../profil-prestataire.model';
import { ProfilPrestataireService } from '../service/profil-prestataire.service';

@Component({
  templateUrl: './profil-prestataire-delete-dialog.component.html',
})
export class ProfilPrestataireDeleteDialogComponent {
  profilPrestataire?: IProfilPrestataire;

  constructor(protected profilPrestataireService: ProfilPrestataireService, public activeModal: NgbActiveModal) {}

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.profilPrestataireService.delete(id).subscribe(() => {
      this.activeModal.close('deleted');
    });
  }
}

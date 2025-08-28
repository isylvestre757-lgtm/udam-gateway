import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IGroupe } from '../groupe.model';
import Swal from 'sweetalert2';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { AcompteComponent } from 'app/entities/groupe/acompte.component';
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';

@Component({
  selector: 'jhi-groupe-detail',
  templateUrl: './groupe-detail.component.html',
})
export class GroupeDetailAdhesionComponent implements OnInit {
  groupe: IGroupe | null = null;
  isSaving?: boolean;
  modalRef?: NgbModalRef;
  nbreDeMois?: number;
  adhesion: IAdhesion | null = null;

  constructor(protected activatedRoute: ActivatedRoute, private modalService: NgbModal) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ groupe }) => {
      this.groupe = groupe;
    });
    this.activatedRoute.data.subscribe(({ adhesion }) => {
      this.adhesion = adhesion;
    });
    this.isSaving = false;
    this.nbreDeMois = 0;
  }

  // Cette fonction permet d'effectuer un nouveau acompte
  acompte(indice: number): any {
    // indice vaut 1 dans le cas d'un ajout
    // indice vaut 2 dans le cas d'une annulation
    if (indice === 2) {
      if (this.groupe?.montantAcompte === null || this.groupe?.montantAcompte === 0) {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Aucun acompte à annuler.',
        });
      }
    }
    this.modalRef = this.modalService.open(AcompteComponent, { size: 'lg', backdrop: 'static', centered: true });
    const contentComponentInstance = this.modalRef.componentInstance;
    contentComponentInstance.groupe = this.groupe;
    contentComponentInstance.indice = indice;

    this.modalRef.componentInstance.clickevent.emit((emit: string) => {
      // this.reinitialiseTab();
      if (emit === 'success ajout') {
        this.groupe = contentComponentInstance.groupeModif;
        if (indice === 1) {
          Swal.fire({
            icon: 'success',
            title: 'Erreur',
            text: 'Enregistrement accompte effectué avec succès.',
          });
        } else if (indice === 2) {
          Swal.fire({
            icon: 'success',
            title: 'Erreur',
            text: 'Annulation accompte effectuée avec succès.',
          });
        }
        this.modalRef?.dismiss('Succès');
      }
    });
    return this.modalRef;
  }

  previousState(): void {
    window.history.back();
  }
}

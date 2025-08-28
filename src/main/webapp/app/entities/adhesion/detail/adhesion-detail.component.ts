import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IAdhesion } from '../adhesion.model';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2';
import { AcompteComponent } from 'app/entities/adhesion/acompte.component';
import { IUserInfos } from 'app/shared/model/userInfos';
import { StateStorageService } from 'app/core/auth/state-storage.service';

@Component({
  selector: 'jhi-adhesion-detail',
  templateUrl: './adhesion-detail.component.html',
})
export class AdhesionDetailComponent implements OnInit {
  adhesion: IAdhesion | null = null;
  isSaving?: boolean;
  modalRef?: NgbModalRef;

  currentStructure: IUserInfos | null = null;

  constructor(protected activatedRoute: ActivatedRoute, private modalService: NgbModal, private stateStorageService: StateStorageService) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ adhesion }) => {
      this.adhesion = adhesion;
    });
    this.isSaving = false;
    this.currentStructure = this.stateStorageService.getUserInfos();
  }

  // Cette fonction permet d'effectuer un nouveau acompte
  acompte(indice: number): any {
    // indice vaut 1 dans le cas d'un ajout
    // indice vaut 2 dans le cas d'une annulation
    if (indice === 2) {
      if (this.adhesion?.montantAcompte === null || this.adhesion?.montantAcompte === 0) {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Aucun acompte à annuler.',
        });
      }
    }
    this.modalRef = this.modalService.open(AcompteComponent, { size: 'lg', backdrop: 'static', centered: true });
    const contentComponentInstance = this.modalRef.componentInstance;
    contentComponentInstance.adhesion = this.adhesion;
    contentComponentInstance.indice = indice;

    this.modalRef.componentInstance.clickevent.emit((emit: string) => {
      // this.reinitialiseTab();
      if (emit === 'success ajout') {
        this.adhesion = contentComponentInstance.adhesionModif;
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

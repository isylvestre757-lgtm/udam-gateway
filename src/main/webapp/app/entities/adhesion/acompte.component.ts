import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { AdhesionService } from 'app/entities/adhesion/service/adhesion.service';
import { AccountService } from 'app/core/auth/account.service';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AccountCotisationService } from 'app/entities/account-cotisation/service/account-cotisation.service';
import Swal from 'sweetalert2';
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { IAdhesionAcompte } from 'app/shared/model/adhesion-acompte.model';

@Component({
  selector: 'jhi-cotisation',
  templateUrl: './acompte.component.html',
  //  styleUrls: ['./adhesion.scss']
})
export class AcompteComponent implements OnInit {
  @Input() adhesion?: IAdhesion;
  @Input() indice?: number;
  @Output() clickevent = new EventEmitter<string>();

  @Output() adhesionModif?: IAdhesion;

  montantAcompte?: number;

  isSaving?: boolean;

  constructor(
    private activeModal: NgbActiveModal,
    protected adhesionService: AdhesionService,
    protected accountService: AccountService,
    protected accountCotisationService: AccountCotisationService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router
  ) {}

  ngOnInit(): void {
    this.isSaving = false;
    if (this.indice === 2) {
      this.montantAcompte = this.adhesion?.montantAcompte;
    }
  }
  close(): void {
    this.clickevent.emit('close');
    this.activeModal.dismiss('Cross click');
    this.activeModal.dismiss('success');
  }

  selection(): void {
    this.clickevent.emit('success ajout');
    this.activeModal.dismiss('success');
  }

  save(): void {
    const adhesionAcompte: IAdhesionAcompte = {
      adhesion: this.adhesion,
      montant: this.montantAcompte,
    };
    if (this.montantAcompte != null && this.montantAcompte > 0) {
      this.isSaving = true;

      if (this.indice === 1) {
        this.subscribeToSaveResponseAcompte(this.accountCotisationService.createAcompteAdhesion(adhesionAcompte));
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Ajout du montant reussi.',
        });
        this.close();
      } else if (this.indice === 2) {
        this.subscribeToSaveResponseAcompte(this.accountCotisationService.cancelAcompteAdhesion(this.adhesion!));
        this.close();
      }
    } else {
      //  this.jhiAlertService.error("Vous devez donner le montant de l'acompte.", null, null);
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: "Vous devez donner le montant de l'acompte.",
      });
    }
  }
  protected subscribeToSaveResponseAcompte(result: Observable<HttpResponse<IAdhesion>>): void {
    result.subscribe(
      (res: HttpResponse<IAdhesion>) => this.onSaveSuccessAcompte(res.body!),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected onSaveSuccessAcompte(adhesion: IAdhesion): void {
    this.adhesionModif = adhesion;
    this.isSaving = false;
    this.clickevent.emit('success ajout');
  }

  protected onSaveError(): void {
    this.isSaving = false;
    this.clickevent.emit('echec ajout');
    this.activeModal.dismiss('echec');
  }
}

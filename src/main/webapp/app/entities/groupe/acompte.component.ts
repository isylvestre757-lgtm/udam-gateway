import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { IGroupe } from 'app/entities/groupe/groupe.model';
import { IGroupeAcompte } from 'app/shared/model/groupe-acompte.model';
import { AdhesionService } from 'app/entities/adhesion/service/adhesion.service';
import { AccountService } from 'app/core/auth/account.service';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AccountCotisationService } from 'app/entities/account-cotisation/service/account-cotisation.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'jhi-cotisation',
  templateUrl: './acompte.component.html',
  //  styleUrls: ['./adhesion.scss']
})
export class AcompteComponent implements OnInit {
  @Input() groupe?: IGroupe;
  @Input() indice?: number;
  @Output() clickevent = new EventEmitter<string>();

  @Output() groupeModif?: IGroupe;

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
      this.montantAcompte = this.groupe?.montantAcompte;
    }
  }

  close(): void {
    this.clickevent.emit('closed');
    this.activeModal.dismiss('Succès');
  }

  selection(): void {
    this.clickevent.emit('success ajout');
    this.activeModal.dismiss('Succès');
  }

  save(): void {
    if (this.montantAcompte != null && this.montantAcompte > 0) {
      this.isSaving = true;
      const groupeAcompte: IGroupeAcompte = {
        groupe: this.groupe,
        montant: this.montantAcompte,
      };
      if (this.indice === 1) {
        this.subscribeToSaveResponseAcompte(this.accountCotisationService.createAcompte(groupeAcompte));
      } else if (this.indice === 2) {
        this.subscribeToSaveResponseAcompte(this.accountCotisationService.cancelAcompte(this.groupe!));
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
  protected subscribeToSaveResponseAcompte(result: Observable<HttpResponse<IGroupe>>): void {
    result.subscribe(
      (res: HttpResponse<IGroupe>) => this.onSaveSuccessAcompte(res.body!),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected onSaveSuccessAcompte(groupe: IGroupe): void {
    this.groupeModif = groupe;
    this.isSaving = false;
    this.clickevent.emit('success ajout');
  }

  protected onSaveError(): void {
    this.isSaving = false;
    this.clickevent.emit('echec ajout');
    this.activeModal.dismiss('echec');
  }
}

import { Component, ViewChild } from '@angular/core';
import { NgbActiveModal, NgbAlert, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

import { IUserInfos } from 'app/shared/model/userInfos';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { IPersonne } from 'app/shared/model/personne.model';
import { CompteAssureurService } from '../service/compte-assureur.service';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

@Component({
  selector: 'jhi-compte-assureur-delete-user-dialog',
  templateUrl: './compte-assureur-delete-user-dialog.component.html',
})
export class CompteAssureurDeleteUserDialogComponent {
  personne?: IPersonne;
  compte?: IUserInfos;
  eventManager: any;
  successMessage = '';
  typeMessage?: string;
  modalRef?: NgbModalRef;
  _success = new Subject<string>();

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;
  constructor(protected compteAssureurService: CompteAssureurService, public activeModal: NgbActiveModal) {
    this.initMessage();
  }

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(5000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }
  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  confirmDelete(compte: IUserInfos | undefined, personne: IPersonne | undefined): void {
    this.initMessage();
    if (compte !== null) {
      console.log(compte?.login);
      if (compte?.login && personne?.id) {
        this.compteAssureurService.deleteCompteUser(compte.login, personne.id).subscribe(
          (response: HttpResponse<any>) => {
            this.afficheMessage('Compte supprimée avec succès', 'succes');
            this.activeModal.dismiss(true);
          },
          (res: HttpErrorResponse) => {
            this.activeModal.dismiss(true);
          }
        );
      }
    }
  }
}

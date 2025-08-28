import { Component, ViewChild } from '@angular/core';

import { NgbActiveModal, NgbAlert, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { AssureurService } from '../service/assureur.service';
import { HttpResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { IStructure } from 'app/shared/model/structure.model';
import { IUserTab } from 'app/shared/model/userTab.model';

@Component({
  selector: 'jhi-assureur-delete-user-dialog',
  templateUrl: './assureur-delete-user-dialog.component.html',
})
export class AssureurDeleteUserDialogComponent {
  successMessage = '';
  typeMessage?: string;
  modalRef?: NgbModalRef;
  _success = new Subject<string>();

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  personne?: IUserTab;
  eventManager: any;
  structure?: IStructure;

  constructor(protected assureurService: AssureurService, public activeModal: NgbActiveModal, protected router: Router) {
    this.initMessage();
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

  clear(): void {
    this.activeModal.dismiss('cancel');
  }
  previousState(): void {
    window.history.back();
  }
  refresh(): void {
    window.location.reload();
  }
  confirmDelete(personne: IUserTab | undefined): void {
    this.initMessage();
    if (personne?.login) {
      this.assureurService.deleteUser(personne.login).subscribe((response: HttpResponse<any>) => {
        this.activeModal.close('deleted');
        this.afficheMessage('Compte supprimée avec succès', 'succes');
        this.refresh();
      });
    }
  }
}

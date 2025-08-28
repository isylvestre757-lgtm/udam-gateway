import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { IRegistreAchat } from './model/registre-achat.model';
import { RegistreAchatService } from './registre-achat.service';

@Component({
  selector: 'jhi-registre-achat-delete-dialog',
  templateUrl: './registre-achat-delete-dialog.component.html',
})
export class RegistreAchatDeleteDialogComponent {
  registreAchat!: IRegistreAchat;

  constructor(protected registreAchatService: RegistreAchatService, public activeModal: NgbActiveModal) {}

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  confirmDelete(id: number): void {
    this.registreAchatService.delete(id).subscribe(response => {
      response.status;
      /* this.eventManager.broadcast({
                name: 'registreAchatListModification',
                content: 'Deleted an registreAchat'
            }); */
      this.activeModal.dismiss(true);
    });
  }
}

@Component({
  selector: 'jhi-registre-achat-delete-popup',
  template: '',
})
export class RegistreAchatDeletePopupComponent implements OnInit, OnDestroy {
  protected ngbModalRef?: NgbModalRef;

  constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ registreAchat }) => {
      setTimeout(() => {
        this.ngbModalRef = this.modalService.open(RegistreAchatDeleteDialogComponent as Component, {
          size: 'lg',
          backdrop: 'static',
          centered: true,
        });
        this.ngbModalRef.componentInstance.registreAchat = registreAchat;
        this.ngbModalRef.result
          .then
          // result => {
          //   this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
          //   // this.ngbModalRef = null;
          // },
          // reason => {
          //   this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
          //   // this.ngbModalRef = null;
          // }
          ();
      }, 0);
    });
  }

  ngOnDestroy(): void {
    // this.ngbModalRef = null;
    console.log('ngOnDestroy()');
  }
}

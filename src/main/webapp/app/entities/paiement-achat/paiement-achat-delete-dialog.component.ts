import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { IPaiementAchat } from './model/paiement-achat.model';
import { PaiementAchatService } from './paiement-achat.service';

@Component({
  selector: 'jhi-paiement-achat-delete-dialog',
  templateUrl: './paiement-achat-delete-dialog.component.html',
})
export class PaiementAchatDeleteDialogComponent {
  paiementAchat?: IPaiementAchat;

  constructor(protected paiementAchatService: PaiementAchatService, public activeModal: NgbActiveModal) {}

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  confirmDelete(id: number): void {
    this.paiementAchatService.delete(id).subscribe(response => {
      /* this.eventManager.broadcast({
                name: 'paiementAchatListModification',
                content: 'Deleted an paiementAchat'
            }); */
      this.activeModal.dismiss(true);
    });
  }
}

@Component({
  selector: 'jhi-paiement-achat-delete-popup',
  template: '',
})
export class PaiementAchatDeletePopupComponent implements OnInit, OnDestroy {
  protected ngbModalRef?: NgbModalRef;

  constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ paiementAchat }) => {
      setTimeout(() => {
        this.ngbModalRef = this.modalService.open(PaiementAchatDeleteDialogComponent as Component, {
          size: 'lg',
          backdrop: 'static',
          centered: true,
        });
        this.ngbModalRef.componentInstance.paiementAchat = paiementAchat;
        this.ngbModalRef.result.then(
          result => {
            this.router.navigate(['/paiement-achat', { outlets: { popup: null } }]);
            // this.ngbModalRef = null;
          },
          reason => {
            this.router.navigate(['/paiement-achat', { outlets: { popup: null } }]);
            // this.ngbModalRef = null;
          }
        );
      }, 0);
    });
  }

  ngOnDestroy(): void {
    // this.ngbModalRef = null;
    console.log('ngOnDestroy()');
  }
}

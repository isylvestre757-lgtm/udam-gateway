import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IMotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';
import { MotifRejetFactureService } from './motif-rejet-facture.service';

@Component({
  selector: 'jhi-motif-rejet-facture-delete-dialog',
  templateUrl: './motif-rejet-facture-delete-dialog.component.html',
})
export class MotifRejetFactureDeleteDialogComponent {
  motifRejetFacture?: IMotifRejetFacture;

  constructor(
    protected motifRejetFactureService: MotifRejetFactureService,
    public activeModal: NgbActiveModal,
    protected eventManager: JhiEventManager
  ) {}

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  confirmDelete(id: number): void {
    this.motifRejetFactureService.delete(id).subscribe(response => {
      this.eventManager.broadcast({
        name: 'motifRejetFactureListModification',
        content: 'Deleted an motifRejetFacture',
      });
      this.activeModal.dismiss(true);
    });
  }
}

@Component({
  selector: 'jhi-motif-rejet-facture-delete-popup',
  template: '',
})
export class MotifRejetFactureDeletePopupComponent implements OnInit, OnDestroy {
  protected ngbModalRef!: NgbModalRef | null;

  constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ motifRejetFacture }) => {
      setTimeout(() => {
        this.ngbModalRef = this.modalService.open(MotifRejetFactureDeleteDialogComponent as Component, {
          size: 'lg',
          backdrop: 'static',
          centered: true,
        });
        this.ngbModalRef.componentInstance.motifRejetFacture = motifRejetFacture;
        this.ngbModalRef.result.then(
          result => {
            this.router.navigate(['/motif-rejet-facture', { outlets: { popup: null } }]);
            this.ngbModalRef = null;
          },
          reason => {
            this.router.navigate(['/motif-rejet-facture', { outlets: { popup: null } }]);
            this.ngbModalRef = null;
          }
        );
      }, 0);
    });
  }

  ngOnDestroy(): void {
    this.ngbModalRef = null;
  }
}

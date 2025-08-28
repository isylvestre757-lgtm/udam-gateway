import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IParrain } from './parrain.model';
import { ParrainService } from './parrain.service';

@Component({
  selector: 'jhi-parrain-delete-dialog',
  templateUrl: './parrain-delete-dialog.component.html',
})
export class ParrainDeleteDialogComponent {
  parrain?: IParrain;

  constructor(protected parrainService: ParrainService, public activeModal: NgbActiveModal, protected eventManager: JhiEventManager) {}

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  confirmDelete(id: number): void {
    this.parrainService.delete(id).subscribe(response => {
      this.eventManager.broadcast({
        name: 'parrainListModification',
        content: 'Deleted an parrain',
      });
      this.activeModal.dismiss(true);
    });
  }
}

@Component({
  selector: 'jhi-parrain-delete-popup',
  template: '',
})
export class ParrainDeletePopupComponent implements OnInit, OnDestroy {
  protected ngbModalRef?: NgbModalRef | null;

  constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ parrain }) => {
      setTimeout(() => {
        this.ngbModalRef = this.modalService.open(ParrainDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
        this.ngbModalRef.componentInstance.parrain = parrain;
        this.ngbModalRef.result.then(
          result => {
            this.router.navigate(['/parrain', { outlets: { popup: null } }]);
            this.ngbModalRef = null;
          },
          reason => {
            this.router.navigate(['/parrain', { outlets: { popup: null } }]);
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

import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IParrainage } from './parrainage.model';
import { ParrainageService } from './parrainage.service';

@Component({
  selector: 'jhi-parrainage-delete-dialog',
  templateUrl: './parrainage-delete-dialog.component.html',
})
export class ParrainageDeleteDialogComponent {
  parrainage?: IParrainage;

  constructor(
    protected parrainageService: ParrainageService,
    public activeModal: NgbActiveModal,
    protected eventManager: JhiEventManager
  ) {}

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  confirmDelete(id: number): void {
    this.parrainageService.delete(id).subscribe(response => {
      this.eventManager.broadcast({
        name: 'parrainageListModification',
        content: 'Deleted an parrainage',
      });
      this.activeModal.dismiss(true);
    });
  }
}

@Component({
  selector: 'jhi-parrainage-delete-popup',
  template: '',
})
export class ParrainageDeletePopupComponent implements OnInit, OnDestroy {
  protected ngbModalRef?: NgbModalRef | null;

  constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ parrainage }) => {
      setTimeout(() => {
        this.ngbModalRef = this.modalService.open(ParrainageDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
        this.ngbModalRef.componentInstance.parrainage = parrainage;
        this.ngbModalRef.result.then(
          result => {
            this.router.navigate(['/parrainage', { outlets: { popup: null } }]);
            this.ngbModalRef = null;
          },
          reason => {
            this.router.navigate(['/parrainage', { outlets: { popup: null } }]);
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

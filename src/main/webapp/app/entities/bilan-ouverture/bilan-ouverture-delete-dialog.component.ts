import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { BilanOuvertureService } from './bilan-ouverture.service';
import { IBilanOuverture } from './model/bilan-ouverture.model';

@Component({
  selector: 'jhi-bilan-ouverture-delete-dialog',
  templateUrl: './bilan-ouverture-delete-dialog.component.html',
})
export class BilanOuvertureDeleteDialogComponent {
  bilanOuverture!: IBilanOuverture;

  constructor(protected bilanOuvertureService: BilanOuvertureService, public activeModal: NgbActiveModal) {}

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  confirmDelete(id: number): void {
    this.bilanOuvertureService.delete(id).subscribe(response => {
      /* this.eventManager.broadcast({
                name: 'bilanOuvertureListModification',
                content: 'Deleted an bilanOuverture'
            }); */
      response.status; // Pour ne pas créer un warning no used variable
      this.activeModal.dismiss(true);
    });
  }
}

@Component({
  selector: 'jhi-bilan-ouverture-delete-popup',
  template: '',
})
export class BilanOuvertureDeletePopupComponent implements OnInit, OnDestroy {
  protected ngbModalRef?: NgbModalRef;

  constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ bilanOuverture }) => {
      setTimeout(() => {
        this.ngbModalRef = this.modalService.open(BilanOuvertureDeleteDialogComponent as Component, {
          size: 'lg',
          backdrop: 'static',
          centered: true,
        });
        this.ngbModalRef.componentInstance.bilanOuverture = bilanOuverture;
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

import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ITypePlanComptable } from './model/type-plan-comptable.model';
import { TypePlanComptableService } from './type-plan-comptable.service';

@Component({
  selector: 'jhi-type-plan-comptable-delete-dialog',
  templateUrl: './type-plan-comptable-delete-dialog.component.html',
})
export class TypePlanComptableDeleteDialogComponent {
  typePlanComptable?: ITypePlanComptable;

  constructor(protected typePlanComptableService: TypePlanComptableService, public activeModal: NgbActiveModal) {}

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  confirmDelete(id: number): void {
    this.typePlanComptableService.delete(id).subscribe(response => {
      response.status;
      this.activeModal.dismiss(true);
    });
  }
}

@Component({
  selector: 'jhi-type-plan-comptable-delete-popup',
  template: '',
})
export class TypePlanComptableDeletePopupComponent implements OnInit, OnDestroy {
  protected ngbModalRef?: NgbModalRef;

  constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ typePlanComptable }) => {
      setTimeout(() => {
        this.ngbModalRef = this.modalService.open(TypePlanComptableDeleteDialogComponent as Component, {
          size: 'lg',
          backdrop: 'static',
          centered: true,
        });
        this.ngbModalRef.componentInstance.typePlanComptable = typePlanComptable;
        this.ngbModalRef.result.then();
      }, 0);
    });
  }

  ngOnDestroy(): void {
    // this.ngbModalRef = null;
    console.log('ngOnDestroy()');
  }
}

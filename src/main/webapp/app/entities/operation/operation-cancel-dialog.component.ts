import { Component, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { OperationService } from './operation.service';
import { Observable } from 'rxjs';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { IOperation } from './model/operation.model';

@Component({
  selector: 'jhi-operation-cancel-dialog',
  templateUrl: './operation-cancel-dialog.component.html',
})
export class OperationCancelDialogComponent {
  operation?: IOperation;
  isSaving?: boolean;
  @Output() clickevent = new EventEmitter<string>();

  constructor(protected operationService: OperationService, public activeModal: NgbActiveModal) {}

  clear(): void {
    this.clickevent.emit('cancel');
    this.activeModal.dismiss('cancel');
  }

  confirmCancel(operation: IOperation): void {
    this.isSaving = true;
    operation.estAnnulee = true;
    this.subscribeToSaveResponse(this.operationService.annulation(operation));
  }

  previousState(): void {
    window.history.back();
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IOperation>>): void {
    result.subscribe(
      (res: HttpResponse<IOperation>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError(res.error.errorKey)
    );
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.activeModal.dismiss(true);
    this.clickevent.emit('success annulation');
    this.activeModal.dismiss('Succès');
    this.previousState();
  }

  protected onSaveError(msg: any): void {
    this.isSaving = false;
    this.clickevent.emit(msg);
    this.activeModal.dismiss('Succès');
  }
}

@Component({
  selector: 'jhi-operation-cancel-popup',
  template: '',
})
export class OperationCancelPopupComponent implements OnInit, OnDestroy {
  protected ngbModalRef?: NgbModalRef;

  constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ operation }) => {
      setTimeout(() => {
        this.ngbModalRef = this.modalService.open(OperationCancelDialogComponent as Component, {
          size: 'lg',
          backdrop: 'static',
          centered: true,
        });
        this.ngbModalRef.componentInstance.operation = operation;
        this.ngbModalRef.result.then(
          result => {
            this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
            // this.ngbModalRef = null;
          },
          reason => {
            this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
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

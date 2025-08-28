import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { debounceTime, filter, map } from 'rxjs/operators';
import { NgbModalRef, NgbModal, NgbAlert } from '@ng-bootstrap/ng-bootstrap';

import { DatePipe } from '@angular/common';
import { IMotifAnnulationOperation } from 'app/shared/model/motif-annulation-operation.model';
import { TypeMoyenPaiementService } from 'app/entities/type-moyen-paiement';
import { IOperation } from 'app/entities/operation/model/operation.model';
import { ITypeMoyenPaiement, TypeMoyenPaiement } from 'app/entities/type-moyen-paiement/model/type-moyen-paiement.model';
import { OperationService } from 'app/entities/operation/service/operation.service';
import { OperationCancelDialogComponent } from 'app/entities/operation';

@Component({
  selector: 'jhi-operation-detail',
  templateUrl: './operation-detail.component.html',
  styleUrls: ['./operation.scss'],
})
export class OperationDetailComponent implements OnInit {
  operation?: IOperation;
  typeMoyenPaiement?: ITypeMoyenPaiement;
  isSaving?: boolean;
  motifAnnulationOperations?: IMotifAnnulationOperation[];
  operation_annulee?: boolean;

  modalRef?: NgbModalRef;

  typeMessage?: string;
  _success = new Subject<string>();

  staticAlertClosed = false;
  successMessage = '';

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  constructor(
    public datepipe: DatePipe,
    protected activatedRoute: ActivatedRoute,
    protected operationService: OperationService,
    protected typeMoyenPaiementService: TypeMoyenPaiementService,
    private modalService: NgbModal
  ) {}

  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(15000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }

  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }

  ngOnInit(): void {
    this.initMessage();
    this.typeMoyenPaiement = new TypeMoyenPaiement();
    this.activatedRoute.data.subscribe(({ operation }) => {
      this.operation = operation;
      if (this.operation?.typeMoyenPaiement?.id) {
        this.typeMoyenPaiementService.find(this.operation.typeMoyenPaiement.id).subscribe(
          (res: HttpResponse<ITypeMoyenPaiement>) => {
            if (res.body) {
              this.typeMoyenPaiement = res.body;
            }
          },
          (res: HttpErrorResponse) => this.onError(res.message)
        );
      }
      if (this.operation) {
        this.operationService.queryMotifAnnulationOperation().subscribe(
          (res: HttpResponse<IMotifAnnulationOperation[]>) => {
            if (res.body) {
              this.motifAnnulationOperations = res.body;
              this.operation_annulee = this.operation?.estAnnulee;
            }
          },
          (res: HttpErrorResponse) => this.onError(res.message)
        );
      }
    });
  }

  previousState(): void {
    window.history.back();
  }

  changeState(operation: IOperation): void {
    this.open(operation);
  }

  open(operation: IOperation): any {
    if (this.operation?.estAnnulee === true) {
      if (this.operation.motifAnnulationOperation != null) {
        this.modalRef = this.modalService.open(OperationCancelDialogComponent, { centered: true });
        const contentComponentInstance = this.modalRef.componentInstance;
        contentComponentInstance.operation = this.operation;
        this.modalRef.componentInstance.clickevent.subscribe((emit: string) => {
          if (emit === 'success annulation') {
            this.afficheMessage('Contre-passation effectuée avec succès.', 'success');
          } else if (emit === 'cancel') {
            if (this.operation) {
              this.operation.estAnnulee = false;
            }
          } else {
            this.afficheMessage(emit, 'danger');
          }
        });
        return this.modalRef;
      } else {
        this.operation.estAnnulee = false;
        this.afficheMessage('Merci de choisir le motif de la contre-passation de cette opération.', 'danger');
      }
    } else {
      this.afficheMessage("Merci d'activer le bouton Opération à contre-passer.", 'danger');
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IOperation>>): void {
    result.subscribe(
      (res: HttpResponse<IOperation>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.previousState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected onError(errorMessage: string): void {
    this.afficheMessage(errorMessage, 'danger');
  }
}

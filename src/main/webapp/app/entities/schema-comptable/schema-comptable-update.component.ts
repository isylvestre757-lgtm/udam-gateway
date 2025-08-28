import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ISchemaComptable } from './model/schema-comptable.model';
import { INatureOperation } from '../nature-operation/model/nature-operation.model';
import { SchemaComptableService } from './schema-comptable.service';
import { NatureOperationService } from '../nature-operation/nature-operation.service';
import { CompteSchemaService } from '../compte-schema/compte-schema.service';
import { ICompteSchema } from '../compte-schema/model/compte-schema.model';

@Component({
  selector: 'jhi-schema-comptable-update',
  templateUrl: './schema-comptable-update.component.html',
})
export class SchemaComptableUpdateComponent implements OnInit {
  schemaComptable?: ISchemaComptable;
  isSaving?: boolean;

  natureoperations?: INatureOperation[];

  compteschemas?: ICompteSchema[];

  constructor(
    // protected jhiAlertService: JhiAlertService,
    protected schemaComptableService: SchemaComptableService,
    protected natureOperationService: NatureOperationService,
    protected compteSchemaService: CompteSchemaService,
    protected activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.isSaving = false;
    this.activatedRoute.data.subscribe(({ schemaComptable }) => {
      this.schemaComptable = schemaComptable;
    });
    this.natureOperationService.query().subscribe(
      (res: HttpResponse<INatureOperation[]>) => {
        if (res.body) {
          this.natureoperations = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
    this.compteSchemaService.query().subscribe(
      (res: HttpResponse<ICompteSchema[]>) => {
        if (res.body) {
          this.compteschemas = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    if (this.schemaComptable) {
      if (this.schemaComptable.id !== undefined) {
        this.subscribeToSaveResponse(this.schemaComptableService.update(this.schemaComptable));
      } else {
        this.subscribeToSaveResponse(this.schemaComptableService.create(this.schemaComptable));
      }
    }
  }

  trackNatureOperationById(index: number, item: INatureOperation): any {
    return item.id;
  }

  trackCompteSchemaById(index: number, item: ICompteSchema): any {
    return item.id;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ISchemaComptable>>): void {
    result.subscribe();
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.previousState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected onError(errorMessage: string): void {
    // this.jhiAlertService.error(errorMessage, null, null);
    console.log('errorMessage ************ ', errorMessage);
  }
}

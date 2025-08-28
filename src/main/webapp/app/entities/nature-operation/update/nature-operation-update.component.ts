import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { CompteService } from 'app/entities/compte';
import { ICompte } from 'app/shared/model/compte.model';
import { INatureOperation, NatureOperation } from 'app/entities/nature-operation/model/nature-operation.model';
import { NatureOperationService } from 'app/entities/nature-operation/service/nature-operation.service';

@Component({
  selector: 'jhi-nature-operation-update',
  templateUrl: './nature-operation-update.component.html',
})
export class NatureOperationUpdateComponent implements OnInit {
  natureOperation?: INatureOperation;
  isSaving?: boolean;

  comptes?: ICompte[];

  constructor(
    // protected jhiAlertService: JhiAlertService,
    protected natureOperationService: NatureOperationService,
    protected compteService: CompteService,
    protected activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.natureOperation = new NatureOperation();
    this.natureOperation = {
      code: '',
      libelle: '',
      sens: '',
    };
    this.isSaving = false;
    this.activatedRoute.data.subscribe(({ natureOperation }) => {
      this.natureOperation = natureOperation;
    });
    this.compteService.queryCompteIfFeuille().subscribe(
      (res: HttpResponse<ICompte[]>) => {
        if (res.body) {
          this.comptes = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    if (this.natureOperation) {
      this.isSaving = true;
      if (this.natureOperation.id !== undefined) {
        this.subscribeToSaveResponse(this.natureOperationService.update(this.natureOperation));
      } else {
        this.subscribeToSaveResponse(this.natureOperationService.create(this.natureOperation));
      }
    }
  }

  trackCompteById(index: number, item: ICompte): any {
    return item.id;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<INatureOperation>>): void {
    result.subscribe(
      (res: HttpResponse<INatureOperation>) => this.onSaveSuccess(),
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
    // this.jhiAlertService.error(errorMessage, null, null);
    console.log('errorMessage ************ ', errorMessage);
  }
}

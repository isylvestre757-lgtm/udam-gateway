import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { ITypePiece, TypePiece } from '../type-piece.model';
import { TypePieceService } from '../service/type-piece.service';

@Component({
  selector: 'jhi-type-piece-update',
  templateUrl: './type-piece-update.component.html',
})
export class TypePieceUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
    code: [],
    libelle: [],
  });

  constructor(protected typePieceService: TypePieceService, protected activatedRoute: ActivatedRoute, protected fb: FormBuilder) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ typePiece }) => {
      this.updateForm(typePiece);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const typePiece = this.createFromForm();
    if (typePiece.id !== undefined) {
      this.subscribeToSaveResponse(this.typePieceService.update(typePiece));
    } else {
      this.subscribeToSaveResponse(this.typePieceService.create(typePiece));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypePiece>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      () => this.onSaveSuccess(),
      () => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(typePiece: ITypePiece): void {
    this.editForm.patchValue({
      id: typePiece.id,
      code: typePiece.code,
      libelle: typePiece.libelle,
    });
  }

  protected createFromForm(): ITypePiece {
    return {
      ...new TypePiece(),
      id: this.editForm.get(['id'])!.value,
      code: this.editForm.get(['code'])!.value,
      libelle: this.editForm.get(['libelle'])!.value,
    };
  }
}

import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { ITypeTraitement, TypeTraitement } from '../type-traitement.model';
import { TypeTraitementService } from '../service/type-traitement.service';

@Component({
  selector: 'jhi-type-traitement-update',
  templateUrl: './type-traitement-update.component.html',
})
export class TypeTraitementUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
  });

  constructor(
    protected typeTraitementService: TypeTraitementService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ typeTraitement }) => {
      this.updateForm(typeTraitement);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const typeTraitement = this.createFromForm();
    if (typeTraitement.id !== undefined) {
      this.subscribeToSaveResponse(this.typeTraitementService.update(typeTraitement));
    } else {
      this.subscribeToSaveResponse(this.typeTraitementService.create(typeTraitement));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeTraitement>>): void {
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

  protected updateForm(typeTraitement: ITypeTraitement): void {
    this.editForm.patchValue({
      id: typeTraitement.id,
    });
  }

  protected createFromForm(): ITypeTraitement {
    return {
      ...new TypeTraitement(),
      id: this.editForm.get(['id'])!.value,
    };
  }
}

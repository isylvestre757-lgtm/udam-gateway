import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { MutuelleService } from '../service/mutuelle.service';
import { IMutuelle, Mutuelle } from 'app/shared/model/mutuelle.model';

@Component({
  selector: 'jhi-mutuelle-update',
  templateUrl: './mutuelle-update.component.html',
})
export class MutuelleUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
  });

  constructor(protected mutuelleService: MutuelleService, protected activatedRoute: ActivatedRoute, protected fb: FormBuilder) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ mutuelle }) => {
      this.updateForm(mutuelle);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const mutuelle = this.createFromForm();
    if (mutuelle.id !== undefined) {
      this.subscribeToSaveResponse(this.mutuelleService.update(mutuelle));
    } else {
      this.subscribeToSaveResponse(this.mutuelleService.create(mutuelle));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IMutuelle>>): void {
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

  protected updateForm(mutuelle: IMutuelle): void {
    this.editForm.patchValue({
      id: mutuelle.id,
    });
  }

  protected createFromForm(): IMutuelle {
    return {
      ...new Mutuelle(),
      id: this.editForm.get(['id'])!.value,
    };
  }
}

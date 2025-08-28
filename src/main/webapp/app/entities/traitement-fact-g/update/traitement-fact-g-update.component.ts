import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { TraitementFactGService } from '../service/traitement-fact-g.service';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { FactureGlobale } from '../../../shared/model/facture-globale.model';

@Component({
  selector: 'jhi-traitement-fact-g-update',
  templateUrl: './traitement-fact-g-update.component.html',
})
export class TraitementFactGUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
  });

  constructor(
    protected traitementFactGService: TraitementFactGService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ traitementFactG }) => {
      this.updateForm(traitementFactG);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const traitementFactG = this.createFromForm();
    if (traitementFactG.id !== undefined) {
      // this.subscribeToSaveResponse(this.traitementFactGService.update(traitementFactG));
    } else {
      this.subscribeToSaveResponse(this.traitementFactGService.create(traitementFactG));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IFactureGlobale>>): void {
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

  protected updateForm(traitementFactG: IFactureGlobale): void {
    this.editForm.patchValue({
      id: traitementFactG.id,
    });
  }

  protected createFromForm(): IFactureGlobale {
    return {
      ...new FactureGlobale(),
      id: this.editForm.get(['id'])!.value,
    };
  }
}

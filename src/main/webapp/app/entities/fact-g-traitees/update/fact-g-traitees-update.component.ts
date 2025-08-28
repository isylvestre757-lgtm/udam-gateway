import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { FactGTraiteesService } from '../service/fact-g-traitees.service';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { FactureGlobale } from '../../../shared/model/facture-globale.model';

@Component({
  selector: 'jhi-fact-g-traitees-update',
  templateUrl: './fact-g-traitees-update.component.html',
})
export class FactGTraiteesUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
  });

  constructor(protected factGTraiteesService: FactGTraiteesService, protected activatedRoute: ActivatedRoute, protected fb: FormBuilder) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ factGTraitees }) => {
      this.updateForm(factGTraitees);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const factGTraitees = this.createFromForm();
    if (factGTraitees.id !== undefined) {
      // this.subscribeToSaveResponse(this.factGTraiteesService.update(factGTraitees));
    } else {
      this.subscribeToSaveResponse(this.factGTraiteesService.create(factGTraitees));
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

  protected updateForm(factGTraitees: IFactureGlobale): void {
    this.editForm.patchValue({
      id: factGTraitees.id,
    });
  }

  protected createFromForm(): IFactureGlobale {
    return {
      ...new FactureGlobale(),
      id: this.editForm.get(['id'])!.value,
    };
  }
}

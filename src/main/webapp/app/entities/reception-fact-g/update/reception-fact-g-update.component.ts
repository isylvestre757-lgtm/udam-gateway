import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { ReceptionFactGService } from '../service/reception-fact-g.service';
import { FactureGlobale, IFactureGlobale } from 'app/shared/model/facture-globale.model';

@Component({
  selector: 'jhi-reception-fact-g-update',
  templateUrl: './reception-fact-g-update.component.html',
})
export class ReceptionFactGUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
  });

  constructor(
    protected receptionFactGService: ReceptionFactGService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ receptionFactG }) => {
      this.updateForm(receptionFactG);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const receptionFactG = this.createFromForm();
    if (receptionFactG.id !== undefined) {
      // this.subscribeToSaveResponse(this.receptionFactGService.update(receptionFactG));
    } else {
      this.subscribeToSaveResponse(this.receptionFactGService.create(receptionFactG));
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

  protected updateForm(receptionFactG: IFactureGlobale): void {
    this.editForm.patchValue({
      id: receptionFactG.id,
    });
  }

  protected createFromForm(): IFactureGlobale {
    return {
      ...new FactureGlobale(),
      id: this.editForm.get(['id'])!.value,
    };
  }
}

import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { IHistoriquebenefquitte, Historiquebenefquitte } from '../historiquebenefquitte.model';
import { HistoriquebenefquitteService } from '../service/historiquebenefquitte.service';

@Component({
  selector: 'jhi-historiquebenefquitte-update',
  templateUrl: './historiquebenefquitte-update.component.html',
})
export class HistoriquebenefquitteUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
  });

  constructor(
    protected historiquebenefquitteService: HistoriquebenefquitteService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ historiquebenefquitte }) => {
      this.updateForm(historiquebenefquitte);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const historiquebenefquitte = this.createFromForm();
    if (historiquebenefquitte.id !== undefined) {
      this.subscribeToSaveResponse(this.historiquebenefquitteService.update(historiquebenefquitte));
    } else {
      this.subscribeToSaveResponse(this.historiquebenefquitteService.create(historiquebenefquitte));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IHistoriquebenefquitte>>): void {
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

  protected updateForm(historiquebenefquitte: IHistoriquebenefquitte): void {
    this.editForm.patchValue({
      id: historiquebenefquitte.id,
    });
  }

  protected createFromForm(): IHistoriquebenefquitte {
    return {
      ...new Historiquebenefquitte(),
      id: this.editForm.get(['id'])!.value,
    };
  }
}

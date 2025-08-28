import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { TableValeurService } from '../service/table-valeur.service';
import { ITableValeur, TableValeur } from 'app/shared/model/table-valeur.model';

@Component({
  selector: 'jhi-table-valeur-update',
  templateUrl: './table-valeur-update.component.html',
})
export class TableValeurUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
    code: [],
    libelle: [],
  });

  constructor(protected tableValeurService: TableValeurService, protected activatedRoute: ActivatedRoute, protected fb: FormBuilder) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ tableValeur }) => {
      this.updateForm(tableValeur);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const tableValeur = this.createFromForm();
    if (tableValeur.id !== undefined) {
      this.subscribeToSaveResponse(this.tableValeurService.update(tableValeur));
    } else {
      this.subscribeToSaveResponse(this.tableValeurService.create(tableValeur));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITableValeur>>): void {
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

  protected updateForm(tableValeur: ITableValeur): void {
    this.editForm.patchValue({
      id: tableValeur.id,
      code: tableValeur.code,
      libelle: tableValeur.libelle,
    });
  }

  protected createFromForm(): ITableValeur {
    return {
      ...new TableValeur(),
      id: this.editForm.get(['id'])!.value,
      code: this.editForm.get(['code'])!.value,
      libelle: this.editForm.get(['libelle'])!.value,
    };
  }
}

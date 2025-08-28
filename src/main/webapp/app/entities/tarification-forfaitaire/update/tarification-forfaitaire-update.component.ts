import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { ITarificationForfaitaire, TarificationForfaitaire } from '../tarification-forfaitaire.model';
import { TarificationForfaitaireService } from '../service/tarification-forfaitaire.service';

@Component({
  selector: 'jhi-tarification-forfaitaire-update',
  templateUrl: './tarification-forfaitaire-update.component.html',
})
export class TarificationForfaitaireUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
    structureId: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
  });

  constructor(
    protected tarificationForfaitaireService: TarificationForfaitaireService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ tarificationForfaitaire }) => {
      if (tarificationForfaitaire.id === undefined) {
        const today = dayjs().startOf('day');
        tarificationForfaitaire.dateInsert = today;
        tarificationForfaitaire.dateUpdate = today;
      }

      this.updateForm(tarificationForfaitaire);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const tarificationForfaitaire = this.createFromForm();
    if (tarificationForfaitaire.id !== undefined) {
      this.subscribeToSaveResponse(this.tarificationForfaitaireService.update(tarificationForfaitaire));
    } else {
      this.subscribeToSaveResponse(this.tarificationForfaitaireService.create(tarificationForfaitaire));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITarificationForfaitaire>>): void {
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

  protected updateForm(tarificationForfaitaire: ITarificationForfaitaire): void {
    this.editForm.patchValue({
      id: tarificationForfaitaire.id,
      structureId: tarificationForfaitaire.structureId,
      userInsertId: tarificationForfaitaire.userInsertId,
      userUpdateId: tarificationForfaitaire.userUpdateId,
      dateInsert: tarificationForfaitaire.dateInsert ? tarificationForfaitaire.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: tarificationForfaitaire.dateUpdate ? tarificationForfaitaire.dateUpdate.format(DATE_TIME_FORMAT) : null,
    });
  }

  protected createFromForm(): ITarificationForfaitaire {
    return {
      ...new TarificationForfaitaire(),
      id: this.editForm.get(['id'])!.value,
      structureId: this.editForm.get(['structureId'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
    };
  }
}

import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { IPharmacie, Pharmacie } from '../pharmacie.model';
import { PharmacieService } from '../service/pharmacie.service';

@Component({
  selector: 'jhi-pharmacie-update',
  templateUrl: './pharmacie-update.component.html',
})
export class PharmacieUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
    denomination: [],
    adresse: [],
    telephone: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
  });

  constructor(protected pharmacieService: PharmacieService, protected activatedRoute: ActivatedRoute, protected fb: FormBuilder) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ pharmacie }) => {
      if (pharmacie.id === undefined) {
        const today = dayjs().startOf('day');
        pharmacie.dateInsert = today;
        pharmacie.dateUpdate = today;
      }

      this.updateForm(pharmacie);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const pharmacie = this.createFromForm();
    if (pharmacie.id !== undefined) {
      this.subscribeToSaveResponse(this.pharmacieService.update(pharmacie));
    } else {
      this.subscribeToSaveResponse(this.pharmacieService.create(pharmacie));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IPharmacie>>): void {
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

  protected updateForm(pharmacie: IPharmacie): void {
    this.editForm.patchValue({
      id: pharmacie.id,
      denomination: pharmacie.denomination,
      adresse: pharmacie.adresse,
      telephone: pharmacie.telephone,
      userInsertId: pharmacie.userInsertId,
      userUpdateId: pharmacie.userUpdateId,
      dateInsert: pharmacie.dateInsert ? pharmacie.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: pharmacie.dateUpdate ? pharmacie.dateUpdate.format(DATE_TIME_FORMAT) : null,
    });
  }

  protected createFromForm(): IPharmacie {
    return {
      ...new Pharmacie(),
      id: this.editForm.get(['id'])!.value,
      denomination: this.editForm.get(['denomination'])!.value,
      adresse: this.editForm.get(['adresse'])!.value,
      telephone: this.editForm.get(['telephone'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
    };
  }
}

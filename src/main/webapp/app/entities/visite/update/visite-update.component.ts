import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { IVisite, Visite } from '../visite.model';
import { VisiteService } from '../service/visite.service';

@Component({
  selector: 'jhi-visite-update',
  templateUrl: './visite-update.component.html',
})
export class VisiteUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
    structureId: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
  });

  constructor(protected visiteService: VisiteService, protected activatedRoute: ActivatedRoute, protected fb: FormBuilder) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ visite }) => {
      if (visite.id === undefined) {
        const today = dayjs().startOf('day');
        visite.dateInsert = today;
        visite.dateUpdate = today;
      }

      this.updateForm(visite);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const visite = this.createFromForm();
    if (visite.id !== undefined) {
      this.subscribeToSaveResponse(this.visiteService.update(visite));
    } else {
      this.subscribeToSaveResponse(this.visiteService.create(visite));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IVisite>>): void {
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

  protected updateForm(visite: IVisite): void {
    this.editForm.patchValue({
      id: visite.id,
      structureId: visite.structureId,
      userInsertId: visite.userInsertId,
      userUpdateId: visite.userUpdateId,
      dateInsert: visite.dateInsert ? visite.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: visite.dateUpdate ? visite.dateUpdate.format(DATE_TIME_FORMAT) : null,
    });
  }

  protected createFromForm(): IVisite {
    return {
      ...new Visite(),
      id: this.editForm.get(['id'])!.value,
      structureId: this.editForm.get(['structureId'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
    };
  }
}

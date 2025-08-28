import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { ITypeCotisation, TypeCotisation } from '../type-cotisation.model';
import { TypeCotisationService } from '../service/type-cotisation.service';
import { IIntervalle } from 'app/entities/intervalle/intervalle.model';
import { IntervalleService } from 'app/entities/intervalle/service/intervalle.service';
import { IOption } from 'app/entities/option/option.model';
import { OptionService } from 'app/entities/option/service/option.service';

@Component({
  selector: 'jhi-type-cotisation-update',
  templateUrl: './type-cotisation-update.component.html',
})
export class TypeCotisationUpdateComponent implements OnInit {
  isSaving = false;

  intervallesSharedCollection: IIntervalle[] = [];
  optionsSharedCollection: IOption[] = [];

  editForm = this.fb.group({
    id: [],
    code: [],
    structureId: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
    intervalle: [],
    option: [],
  });

  constructor(
    protected typeCotisationService: TypeCotisationService,
    protected intervalleService: IntervalleService,
    protected optionService: OptionService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ typeCotisation }) => {
      if (typeCotisation.id === undefined) {
        const today = dayjs().startOf('day');
        typeCotisation.dateInsert = today;
        typeCotisation.dateUpdate = today;
      }

      this.updateForm(typeCotisation);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const typeCotisation = this.createFromForm();
    if (typeCotisation.id !== undefined) {
      this.subscribeToSaveResponse(this.typeCotisationService.update(typeCotisation));
    } else {
      this.subscribeToSaveResponse(this.typeCotisationService.create(typeCotisation));
    }
  }

  trackIntervalleById(index: number, item: IIntervalle): number {
    return item.id!;
  }

  trackOptionById(index: number, item: IOption): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeCotisation>>): void {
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

  protected updateForm(typeCotisation: ITypeCotisation): void {
    this.editForm.patchValue({
      id: typeCotisation.id,
      code: typeCotisation.code,
      structureId: typeCotisation.structureId,
      userInsertId: typeCotisation.userInsertId,
      userUpdateId: typeCotisation.userUpdateId,
      dateInsert: typeCotisation.dateInsert ? typeCotisation.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: typeCotisation.dateUpdate ? typeCotisation.dateUpdate.format(DATE_TIME_FORMAT) : null,
      intervalle: typeCotisation.intervalle,
      option: typeCotisation.option,
    });

    this.intervallesSharedCollection = this.intervalleService.addIntervalleToCollectionIfMissing(
      this.intervallesSharedCollection,
      typeCotisation.intervalle
    );
    this.optionsSharedCollection = this.optionService.addOptionToCollectionIfMissing(this.optionsSharedCollection, typeCotisation.option);
  }

  protected loadRelationshipsOptions(): void {
    this.intervalleService
      .query()
      .pipe(map((res: HttpResponse<IIntervalle[]>) => res.body ?? []))
      .pipe(
        map((intervalles: IIntervalle[]) =>
          this.intervalleService.addIntervalleToCollectionIfMissing(intervalles, this.editForm.get('intervalle')!.value)
        )
      )
      .subscribe((intervalles: IIntervalle[]) => (this.intervallesSharedCollection = intervalles));

    this.optionService
      .query()
      .pipe(map((res: HttpResponse<IOption[]>) => res.body ?? []))
      .pipe(map((options: IOption[]) => this.optionService.addOptionToCollectionIfMissing(options, this.editForm.get('option')!.value)))
      .subscribe((options: IOption[]) => (this.optionsSharedCollection = options));
  }

  protected createFromForm(): ITypeCotisation {
    return {
      ...new TypeCotisation(),
      id: this.editForm.get(['id'])!.value,
      code: this.editForm.get(['code'])!.value,
      structureId: this.editForm.get(['structureId'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
      intervalle: this.editForm.get(['intervalle'])!.value,
      option: this.editForm.get(['option'])!.value,
    };
  }
}

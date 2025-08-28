import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { ITraitementOrdonnance, TraitementOrdonnance } from '../traitement-ordonnance.model';
import { TraitementOrdonnanceService } from '../service/traitement-ordonnance.service';
import { ITraitement } from 'app/entities/traitement/traitement.model';
import { TraitementService } from 'app/entities/traitement/service/traitement.service';
import { IOrdonnance } from 'app/entities/ordonnance/ordonnance.model';
import { OrdonnanceService } from 'app/entities/ordonnance/service/ordonnance.service';

@Component({
  selector: 'jhi-traitement-ordonnance-update',
  templateUrl: './traitement-ordonnance-update.component.html',
})
export class TraitementOrdonnanceUpdateComponent implements OnInit {
  isSaving = false;

  traitementsSharedCollection: ITraitement[] = [];
  ordonnancesSharedCollection: IOrdonnance[] = [];

  editForm = this.fb.group({
    id: [],
    structureId: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
    traitement: [],
    ordonnance: [],
  });

  constructor(
    protected traitementOrdonnanceService: TraitementOrdonnanceService,
    protected traitementService: TraitementService,
    protected ordonnanceService: OrdonnanceService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ traitementOrdonnance }) => {
      if (traitementOrdonnance.id === undefined) {
        const today = dayjs().startOf('day');
        traitementOrdonnance.dateInsert = today;
        traitementOrdonnance.dateUpdate = today;
      }

      this.updateForm(traitementOrdonnance);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const traitementOrdonnance = this.createFromForm();
    if (traitementOrdonnance.id !== undefined) {
      this.subscribeToSaveResponse(this.traitementOrdonnanceService.update(traitementOrdonnance));
    } else {
      this.subscribeToSaveResponse(this.traitementOrdonnanceService.create(traitementOrdonnance));
    }
  }

  trackTraitementById(index: number, item: ITraitement): number {
    return item.id!;
  }

  trackOrdonnanceById(index: number, item: IOrdonnance): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITraitementOrdonnance>>): void {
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

  protected updateForm(traitementOrdonnance: ITraitementOrdonnance): void {
    this.editForm.patchValue({
      id: traitementOrdonnance.id,
      structureId: traitementOrdonnance.structureId,
      userInsertId: traitementOrdonnance.userInsertId,
      userUpdateId: traitementOrdonnance.userUpdateId,
      dateInsert: traitementOrdonnance.dateInsert ? traitementOrdonnance.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: traitementOrdonnance.dateUpdate ? traitementOrdonnance.dateUpdate.format(DATE_TIME_FORMAT) : null,
      traitement: traitementOrdonnance.traitement,
      ordonnance: traitementOrdonnance.ordonnance,
    });

    this.traitementsSharedCollection = this.traitementService.addTraitementToCollectionIfMissing(
      this.traitementsSharedCollection,
      traitementOrdonnance.traitement
    );
    this.ordonnancesSharedCollection = this.ordonnanceService.addOrdonnanceToCollectionIfMissing(
      this.ordonnancesSharedCollection,
      traitementOrdonnance.ordonnance
    );
  }

  protected loadRelationshipsOptions(): void {
    this.traitementService
      .query()
      .pipe(map((res: HttpResponse<ITraitement[]>) => res.body ?? []))
      .pipe(
        map((traitements: ITraitement[]) =>
          this.traitementService.addTraitementToCollectionIfMissing(traitements, this.editForm.get('traitement')!.value)
        )
      )
      .subscribe((traitements: ITraitement[]) => (this.traitementsSharedCollection = traitements));

    this.ordonnanceService
      .query()
      .pipe(map((res: HttpResponse<IOrdonnance[]>) => res.body ?? []))
      .pipe(
        map((ordonnances: IOrdonnance[]) =>
          this.ordonnanceService.addOrdonnanceToCollectionIfMissing(ordonnances, this.editForm.get('ordonnance')!.value)
        )
      )
      .subscribe((ordonnances: IOrdonnance[]) => (this.ordonnancesSharedCollection = ordonnances));
  }

  protected createFromForm(): ITraitementOrdonnance {
    return {
      ...new TraitementOrdonnance(),
      id: this.editForm.get(['id'])!.value,
      structureId: this.editForm.get(['structureId'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
      traitement: this.editForm.get(['traitement'])!.value,
      ordonnance: this.editForm.get(['ordonnance'])!.value,
    };
  }
}

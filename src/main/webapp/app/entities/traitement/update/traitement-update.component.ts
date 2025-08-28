import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { ITraitement, Traitement } from '../traitement.model';
import { TraitementService } from '../service/traitement.service';
import { ITypeTraitement } from 'app/entities/type-traitement/type-traitement.model';
import { TypeTraitementService } from 'app/entities/type-traitement/service/type-traitement.service';

@Component({
  selector: 'jhi-traitement-update',
  templateUrl: './traitement-update.component.html',
})
export class TraitementUpdateComponent implements OnInit {
  isSaving = false;

  typeTraitementsSharedCollection: ITypeTraitement[] = [];

  editForm = this.fb.group({
    id: [],
    structureId: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
    typeTraitement: [],
  });

  constructor(
    protected traitementService: TraitementService,
    protected typeTraitementService: TypeTraitementService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ traitement }) => {
      if (traitement.id === undefined) {
        const today = dayjs().startOf('day');
        traitement.dateInsert = today;
        traitement.dateUpdate = today;
      }

      this.updateForm(traitement);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const traitement = this.createFromForm();
    if (traitement.id !== undefined) {
      this.subscribeToSaveResponse(this.traitementService.update(traitement));
    } else {
      this.subscribeToSaveResponse(this.traitementService.create(traitement));
    }
  }

  trackTypeTraitementById(index: number, item: ITypeTraitement): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITraitement>>): void {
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

  protected updateForm(traitement: ITraitement): void {
    this.editForm.patchValue({
      id: traitement.id,
      structureId: traitement.structureId,
      userInsertId: traitement.userInsertId,
      userUpdateId: traitement.userUpdateId,
      dateInsert: traitement.dateInsert ? traitement.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: traitement.dateUpdate ? traitement.dateUpdate.format(DATE_TIME_FORMAT) : null,
      typeTraitement: traitement.typeTraitement,
    });

    this.typeTraitementsSharedCollection = this.typeTraitementService.addTypeTraitementToCollectionIfMissing(
      this.typeTraitementsSharedCollection,
      traitement.typeTraitement
    );
  }

  protected loadRelationshipsOptions(): void {
    this.typeTraitementService
      .query()
      .pipe(map((res: HttpResponse<ITypeTraitement[]>) => res.body ?? []))
      .pipe(
        map((typeTraitements: ITypeTraitement[]) =>
          this.typeTraitementService.addTypeTraitementToCollectionIfMissing(typeTraitements, this.editForm.get('typeTraitement')!.value)
        )
      )
      .subscribe((typeTraitements: ITypeTraitement[]) => (this.typeTraitementsSharedCollection = typeTraitements));
  }

  protected createFromForm(): ITraitement {
    return {
      ...new Traitement(),
      id: this.editForm.get(['id'])!.value,
      structureId: this.editForm.get(['structureId'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
      typeTraitement: this.editForm.get(['typeTraitement'])!.value,
    };
  }
}

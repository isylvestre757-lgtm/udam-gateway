import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { IRelation, Relation } from '../relation.model';
import { RelationService } from '../service/relation.service';
import { IGroupe } from 'app/entities/groupe/groupe.model';
import { GroupeService } from 'app/entities/groupe/service/groupe.service';

@Component({
  selector: 'jhi-relation-update',
  templateUrl: './relation-update.component.html',
})
export class RelationUpdateComponent implements OnInit {
  isSaving = false;

  groupesSharedCollection: IGroupe[] = [];

  editForm = this.fb.group({
    id: [],
    libelle: [],
    code: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
    typeGroupe: [],
  });

  constructor(
    protected relationService: RelationService,
    protected groupeService: GroupeService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ relation }) => {
      if (relation.id === undefined) {
        const today = dayjs().startOf('day');
        relation.dateInsert = today;
        relation.dateUpdate = today;
      }

      this.updateForm(relation);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const relation = this.createFromForm();
    if (relation.id !== undefined) {
      this.subscribeToSaveResponse(this.relationService.update(relation));
    } else {
      this.subscribeToSaveResponse(this.relationService.create(relation));
    }
  }

  trackGroupeById(index: number, item: IGroupe): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IRelation>>): void {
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

  protected updateForm(relation: IRelation): void {
    this.editForm.patchValue({
      id: relation.id,
      libelle: relation.libelle,
      code: relation.code,
      userInsertId: relation.userInsertId,
      userUpdateId: relation.userUpdateId,
      dateInsert: relation.dateInsert ? relation.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: relation.dateUpdate ? relation.dateUpdate.format(DATE_TIME_FORMAT) : null,
      typeGroupe: relation.typeGroupe,
    });

    this.groupesSharedCollection = this.groupeService.addGroupeToCollectionIfMissing(this.groupesSharedCollection, relation.typeGroupe);
  }

  protected loadRelationshipsOptions(): void {
    this.groupeService
      .query()
      .pipe(map((res: HttpResponse<IGroupe[]>) => res.body ?? []))
      .pipe(map((groupes: IGroupe[]) => this.groupeService.addGroupeToCollectionIfMissing(groupes, this.editForm.get('typeGroupe')!.value)))
      .subscribe((groupes: IGroupe[]) => (this.groupesSharedCollection = groupes));
  }

  protected createFromForm(): IRelation {
    return {
      ...new Relation(),
      id: this.editForm.get(['id'])!.value,
      code: this.editForm.get(['code'])!.value,
      libelle: this.editForm.get(['libelle'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
      typeGroupe: this.editForm.get(['typeGroupe'])!.value,
    };
  }
}

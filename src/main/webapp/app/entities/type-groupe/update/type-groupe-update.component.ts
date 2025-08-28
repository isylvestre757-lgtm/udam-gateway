import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { ITypeGroupe, TypeGroupe } from '../type-groupe.model';
import { TypeGroupeService } from '../service/type-groupe.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';

@Component({
  selector: 'jhi-type-groupe-update',
  templateUrl: './type-groupe-update.component.html',
})
export class TypeGroupeUpdateComponent implements OnInit {
  isSaving = false;
  typeGroupe!: ITypeGroupe;
  titre?: string;

  editForm = this.fb.group({
    id: [],
    code: [],
    libelle: [],
    droitAdhesion: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
    structureId: this.stateStorageService.getUserInfos().idStructure,
  });

  constructor(
    protected typeGroupeService: TypeGroupeService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder,
    protected stateStorageService: StateStorageService
  ) {}

  ngOnInit(): void {
    const today = dayjs();

    this.activatedRoute.data.subscribe(({ typeGroupe }) => {
      this.typeGroupe = typeGroupe;
      if (typeGroupe.id === undefined) {
        typeGroupe.dateInsert = today;
        typeGroupe.dateUpdate = today;
        typeGroupe.userInsertId = this.stateStorageService.getUserInfos().id;
        (typeGroupe.structureId = this.stateStorageService.getUserInfos().idStructure), (this.titre = "Ajouter un nouveau type d'dhesion");
      }
      if (typeGroupe.id !== undefined) {
        // typeGroupe.dateInsert = today;
        typeGroupe.dateUpdate = today;
        typeGroupe.userUpdateId = this.stateStorageService.getUserInfos().id;
        (typeGroupe.structureId = this.stateStorageService.getUserInfos().idStructure), (this.titre = "Modification du type d'dhesion ");
      }

      this.updateForm(typeGroupe);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const typeGroupe = this.createFromForm();
    if (typeGroupe.id !== undefined) {
      this.subscribeToSaveResponse(this.typeGroupeService.update(typeGroupe));
    } else {
      this.subscribeToSaveResponse(this.typeGroupeService.create(typeGroupe));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeGroupe>>): void {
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

  protected updateForm(typeGroupe: ITypeGroupe): void {
    this.editForm.patchValue({
      id: typeGroupe.id,
      code: typeGroupe.code,
      libelle: typeGroupe.libelle,
      droitAdhesion: typeGroupe.droitAdhesion,
      userInsertId: typeGroupe.userInsertId,
      userUpdateId: this.stateStorageService.getUserInfos().id,
      dateInsert: typeGroupe.dateInsert ? typeGroupe.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: typeGroupe.dateUpdate ? typeGroupe.dateUpdate.format(DATE_TIME_FORMAT) : null,
      structureId: this.stateStorageService.getUserInfos().idStructure,
    });
  }

  protected createFromForm(): ITypeGroupe {
    return {
      ...new TypeGroupe(),
      id: this.editForm.get(['id'])!.value,
      code: this.editForm.get(['code'])!.value,
      libelle: this.editForm.get(['libelle'])!.value,
      droitAdhesion: this.editForm.get(['droitAdhesion'])!.value,
      userInsertId: this.stateStorageService.getUserInfos().id,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
      structureId: this.stateStorageService.getUserInfos().idStructure,
    };
  }
}

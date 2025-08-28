import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { IProfilPrestataire, ProfilPrestataire } from '../profil-prestataire.model';
import { ProfilPrestataireService } from '../service/profil-prestataire.service';

@Component({
  selector: 'jhi-profil-prestataire-update',
  templateUrl: './profil-prestataire-update.component.html',
})
export class ProfilPrestataireUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
    libelle: [],
    structureId: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
  });

  constructor(
    protected profilPrestataireService: ProfilPrestataireService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ profilPrestataire }) => {
      if (profilPrestataire.id === undefined) {
        const today = dayjs().startOf('day');
        profilPrestataire.dateInsert = today;
        profilPrestataire.dateUpdate = today;
      }

      this.updateForm(profilPrestataire);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const profilPrestataire = this.createFromForm();
    if (profilPrestataire.id !== undefined) {
      this.subscribeToSaveResponse(this.profilPrestataireService.update(profilPrestataire));
    } else {
      this.subscribeToSaveResponse(this.profilPrestataireService.create(profilPrestataire));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IProfilPrestataire>>): void {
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

  protected updateForm(profilPrestataire: IProfilPrestataire): void {
    this.editForm.patchValue({
      id: profilPrestataire.id,
      libelle: profilPrestataire.libelle,
      structureId: profilPrestataire.structureId,
      userInsertId: profilPrestataire.userInsertId,
      userUpdateId: profilPrestataire.userUpdateId,
      dateInsert: profilPrestataire.dateInsert ? profilPrestataire.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: profilPrestataire.dateUpdate ? profilPrestataire.dateUpdate.format(DATE_TIME_FORMAT) : null,
    });
  }

  protected createFromForm(): IProfilPrestataire {
    return {
      ...new ProfilPrestataire(),
      id: this.editForm.get(['id'])!.value,
      libelle: this.editForm.get(['libelle'])!.value,
      structureId: this.editForm.get(['structureId'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
    };
  }
}

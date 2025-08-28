import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { IPrestataireSoin, PrestataireSoin } from '../prestataire-soin.model';
import { PrestataireSoinService } from '../service/prestataire-soin.service';
import { IProfilPrestataire } from 'app/entities/profil-prestataire/profil-prestataire.model';
import { ProfilPrestataireService } from 'app/entities/profil-prestataire/service/profil-prestataire.service';

@Component({
  selector: 'jhi-prestataire-soin-update',
  templateUrl: './prestataire-soin-update.component.html',
})
export class PrestataireSoinUpdateComponent implements OnInit {
  isSaving = false;

  profilPrestatairesSharedCollection: IProfilPrestataire[] = [];

  editForm = this.fb.group({
    id: [],
    nom: [],
    prenom: [],
    email: [],
    telephone: [],
    adresse: [],
    structureId: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
    profilPrestatire: [],
  });

  constructor(
    protected prestataireSoinService: PrestataireSoinService,
    protected profilPrestataireService: ProfilPrestataireService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ prestataireSoin }) => {
      if (prestataireSoin.id === undefined) {
        const today = dayjs().startOf('day');
        prestataireSoin.dateInsert = today;
        prestataireSoin.dateUpdate = today;
      }

      this.updateForm(prestataireSoin);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const prestataireSoin = this.createFromForm();
    if (prestataireSoin.id !== undefined) {
      this.subscribeToSaveResponse(this.prestataireSoinService.update(prestataireSoin));
    } else {
      this.subscribeToSaveResponse(this.prestataireSoinService.create(prestataireSoin));
    }
  }

  trackProfilPrestataireById(index: number, item: IProfilPrestataire): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IPrestataireSoin>>): void {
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

  protected updateForm(prestataireSoin: IPrestataireSoin): void {
    this.editForm.patchValue({
      id: prestataireSoin.id,
      nom: prestataireSoin.nom,
      prenom: prestataireSoin.prenom,
      email: prestataireSoin.email,
      telephone: prestataireSoin.telephone,
      adresse: prestataireSoin.adresse,
      structureId: prestataireSoin.structureId,
      userInsertId: prestataireSoin.userInsertId,
      userUpdateId: prestataireSoin.userUpdateId,
      dateInsert: prestataireSoin.dateInsert ? prestataireSoin.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: prestataireSoin.dateUpdate ? prestataireSoin.dateUpdate.format(DATE_TIME_FORMAT) : null,
      profilPrestatire: prestataireSoin.profilPrestatire,
    });

    this.profilPrestatairesSharedCollection = this.profilPrestataireService.addProfilPrestataireToCollectionIfMissing(
      this.profilPrestatairesSharedCollection,
      prestataireSoin.profilPrestatire
    );
  }

  protected loadRelationshipsOptions(): void {
    this.profilPrestataireService
      .query()
      .pipe(map((res: HttpResponse<IProfilPrestataire[]>) => res.body ?? []))
      .pipe(
        map((profilPrestataires: IProfilPrestataire[]) =>
          this.profilPrestataireService.addProfilPrestataireToCollectionIfMissing(
            profilPrestataires,
            this.editForm.get('profilPrestatire')!.value
          )
        )
      )
      .subscribe((profilPrestataires: IProfilPrestataire[]) => (this.profilPrestatairesSharedCollection = profilPrestataires));
  }

  protected createFromForm(): IPrestataireSoin {
    return {
      ...new PrestataireSoin(),
      id: this.editForm.get(['id'])!.value,
      nom: this.editForm.get(['nom'])!.value,
      prenom: this.editForm.get(['prenom'])!.value,
      email: this.editForm.get(['email'])!.value,
      telephone: this.editForm.get(['telephone'])!.value,
      adresse: this.editForm.get(['adresse'])!.value,
      structureId: this.editForm.get(['structureId'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
      profilPrestatire: this.editForm.get(['profilPrestatire'])!.value,
    };
  }
}

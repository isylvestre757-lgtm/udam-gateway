import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { IBonPharmacie, BonPharmacie } from '../bon-pharmacie.model';
import { BonPharmacieService } from '../service/bon-pharmacie.service';
import { IPharmacie } from 'app/entities/pharmacie/pharmacie.model';
import { PharmacieService } from 'app/entities/pharmacie/service/pharmacie.service';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import { BeneficiaireService } from 'app/entities/beneficiaire/service/beneficiaire.service';

@Component({
  selector: 'jhi-bon-pharmacie-update',
  templateUrl: './bon-pharmacie-update.component.html',
})
export class BonPharmacieUpdateComponent implements OnInit {
  isSaving = false;

  pharmaciesSharedCollection: IPharmacie[] = [];
  beneficiairesSharedCollection: IBeneficiaire[] = [];

  editForm = this.fb.group({
    id: [],
    numeroBon: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
    pharmacie: [],
    beneficiaire: [],
  });

  constructor(
    protected bonPharmacieService: BonPharmacieService,
    protected pharmacieService: PharmacieService,
    protected beneficiaireService: BeneficiaireService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ bonPharmacie }) => {
      if (bonPharmacie.id === undefined) {
        const today = dayjs().startOf('day');
        bonPharmacie.dateInsert = today;
        bonPharmacie.dateUpdate = today;
      }

      this.updateForm(bonPharmacie);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const bonPharmacie = this.createFromForm();
    if (bonPharmacie.id !== undefined) {
      this.subscribeToSaveResponse(this.bonPharmacieService.update(bonPharmacie));
    } else {
      this.subscribeToSaveResponse(this.bonPharmacieService.create(bonPharmacie));
    }
  }

  trackPharmacieById(index: number, item: IPharmacie): number {
    return item.id!;
  }

  trackBeneficiaireById(index: number, item: IBeneficiaire): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IBonPharmacie>>): void {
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

  protected updateForm(bonPharmacie: IBonPharmacie): void {
    this.editForm.patchValue({
      id: bonPharmacie.id,
      numeroBon: bonPharmacie.numeroBon,
      userInsertId: bonPharmacie.userInsertId,
      userUpdateId: bonPharmacie.userUpdateId,
      dateInsert: bonPharmacie.dateInsert ? bonPharmacie.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: bonPharmacie.dateUpdate ? bonPharmacie.dateUpdate.format(DATE_TIME_FORMAT) : null,
      pharmacie: bonPharmacie.pharmacie,
      beneficiaire: bonPharmacie.beneficiaire,
    });

    this.pharmaciesSharedCollection = this.pharmacieService.addPharmacieToCollectionIfMissing(
      this.pharmaciesSharedCollection,
      bonPharmacie.pharmacie
    );
    this.beneficiairesSharedCollection = this.beneficiaireService.addBeneficiaireToCollectionIfMissing(
      this.beneficiairesSharedCollection,
      bonPharmacie.beneficiaire
    );
  }

  protected loadRelationshipsOptions(): void {
    this.pharmacieService
      .query()
      .pipe(map((res: HttpResponse<IPharmacie[]>) => res.body ?? []))
      .pipe(
        map((pharmacies: IPharmacie[]) =>
          this.pharmacieService.addPharmacieToCollectionIfMissing(pharmacies, this.editForm.get('pharmacie')!.value)
        )
      )
      .subscribe((pharmacies: IPharmacie[]) => (this.pharmaciesSharedCollection = pharmacies));

    this.beneficiaireService
      .query()
      .pipe(map((res: HttpResponse<IBeneficiaire[]>) => res.body ?? []))
      .pipe(
        map((beneficiaires: IBeneficiaire[]) =>
          this.beneficiaireService.addBeneficiaireToCollectionIfMissing(beneficiaires, this.editForm.get('beneficiaire')!.value)
        )
      )
      .subscribe((beneficiaires: IBeneficiaire[]) => (this.beneficiairesSharedCollection = beneficiaires));
  }

  protected createFromForm(): IBonPharmacie {
    return {
      ...new BonPharmacie(),
      id: this.editForm.get(['id'])!.value,
      numeroBon: this.editForm.get(['numeroBon'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
      pharmacie: this.editForm.get(['pharmacie'])!.value,
      beneficiaire: this.editForm.get(['beneficiaire'])!.value,
    };
  }
}

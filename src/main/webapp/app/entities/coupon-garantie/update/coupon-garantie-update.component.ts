import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { ICouponGarantie, CouponGarantie } from '../coupon-garantie.model';
import { CouponGarantieService } from '../service/coupon-garantie.service';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';
import { BeneficiaireService } from 'app/entities/beneficiaire/service/beneficiaire.service';

@Component({
  selector: 'jhi-coupon-garantie-update',
  templateUrl: './coupon-garantie-update.component.html',
})
export class CouponGarantieUpdateComponent implements OnInit {
  isSaving = false;

  beneficiairesSharedCollection: IBeneficiaire[] = [];

  editForm = this.fb.group({
    id: [],
    libelle: [],
    description: [],
    dateDebut: [],
    dateFin: [],
    structureId: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
    beneficiaire: [],
  });

  constructor(
    protected couponGarantieService: CouponGarantieService,
    protected beneficiaireService: BeneficiaireService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ couponGarantie }) => {
      if (couponGarantie.id === undefined) {
        const today = dayjs().startOf('day');
        couponGarantie.dateInsert = today;
        couponGarantie.dateUpdate = today;
      }

      this.updateForm(couponGarantie);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const couponGarantie = this.createFromForm();
    if (couponGarantie.id !== undefined) {
      this.subscribeToSaveResponse(this.couponGarantieService.update(couponGarantie));
    } else {
      this.subscribeToSaveResponse(this.couponGarantieService.create(couponGarantie));
    }
  }

  trackBeneficiaireById(index: number, item: IBeneficiaire): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ICouponGarantie>>): void {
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

  protected updateForm(couponGarantie: ICouponGarantie): void {
    this.editForm.patchValue({
      id: couponGarantie.id,
      libelle: couponGarantie.libelle,
      description: couponGarantie.description,
      dateDebut: couponGarantie.dateDebut,
      dateFin: couponGarantie.dateFin,
      structureId: couponGarantie.structureId,
      userInsertId: couponGarantie.userInsertId,
      userUpdateId: couponGarantie.userUpdateId,
      dateInsert: couponGarantie.dateInsert ? couponGarantie.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: couponGarantie.dateUpdate ? couponGarantie.dateUpdate.format(DATE_TIME_FORMAT) : null,
      beneficiaire: couponGarantie.beneficiaire,
    });

    this.beneficiairesSharedCollection = this.beneficiaireService.addBeneficiaireToCollectionIfMissing(
      this.beneficiairesSharedCollection,
      couponGarantie.beneficiaire
    );
  }

  protected loadRelationshipsOptions(): void {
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

  protected createFromForm(): ICouponGarantie {
    return {
      ...new CouponGarantie(),
      id: this.editForm.get(['id'])!.value,
      libelle: this.editForm.get(['libelle'])!.value,
      description: this.editForm.get(['description'])!.value,
      dateDebut: this.editForm.get(['dateDebut'])!.value,
      dateFin: this.editForm.get(['dateFin'])!.value,
      structureId: this.editForm.get(['structureId'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
      beneficiaire: this.editForm.get(['beneficiaire'])!.value,
    };
  }
}

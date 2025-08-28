import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { IPaquetSoinServiceOffert, PaquetSoinServiceOffert } from '../paquet-soin-service-offert.model';
import { PaquetSoinServiceOffertService } from '../service/paquet-soin-service-offert.service';
import { IPaquetSoin } from 'app/entities/paquet-soin/paquet-soin.model';
import { PaquetSoinService } from 'app/entities/paquet-soin/service/paquet-soin.service';

@Component({
  selector: 'jhi-paquet-soin-service-offert-update',
  templateUrl: './paquet-soin-service-offert-update.component.html',
})
export class PaquetSoinServiceOffertUpdateComponent implements OnInit {
  isSaving = false;

  paquetSoinsSharedCollection: IPaquetSoin[] = [];

  editForm = this.fb.group({
    id: [],
    dureePlafond: [],
    plafondActe: [],
    plafondParPeriode: [],
    paquetSoin: [],
  });

  constructor(
    protected paquetSoinServiceOffertService: PaquetSoinServiceOffertService,
    protected paquetSoinService: PaquetSoinService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ paquetSoinServiceOffert }) => {
      this.updateForm(paquetSoinServiceOffert);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const paquetSoinServiceOffert = this.createFromForm();
    if (paquetSoinServiceOffert.id !== undefined) {
      this.subscribeToSaveResponse(this.paquetSoinServiceOffertService.update(paquetSoinServiceOffert));
    } else {
      this.subscribeToSaveResponse(this.paquetSoinServiceOffertService.create(paquetSoinServiceOffert));
    }
  }

  trackPaquetSoinById(index: number, item: IPaquetSoin): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IPaquetSoinServiceOffert>>): void {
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

  protected updateForm(paquetSoinServiceOffert: IPaquetSoinServiceOffert): void {
    this.editForm.patchValue({
      id: paquetSoinServiceOffert.id,
      dureePlafond: paquetSoinServiceOffert.dureePlafond,
      plafondActe: paquetSoinServiceOffert.plafondActe,
      plafondParPeriode: paquetSoinServiceOffert.plafondParPeriode,
      paquetSoin: paquetSoinServiceOffert.paquetSoin,
    });

    this.paquetSoinsSharedCollection = this.paquetSoinService.addPaquetSoinToCollectionIfMissing(
      this.paquetSoinsSharedCollection,
      paquetSoinServiceOffert.paquetSoin
    );
  }

  protected loadRelationshipsOptions(): void {
    this.paquetSoinService
      .query()
      .pipe(map((res: HttpResponse<IPaquetSoin[]>) => res.body ?? []))
      .pipe(
        map((paquetSoins: IPaquetSoin[]) =>
          this.paquetSoinService.addPaquetSoinToCollectionIfMissing(paquetSoins, this.editForm.get('paquetSoin')!.value)
        )
      )
      .subscribe((paquetSoins: IPaquetSoin[]) => (this.paquetSoinsSharedCollection = paquetSoins));
  }

  protected createFromForm(): IPaquetSoinServiceOffert {
    return {
      ...new PaquetSoinServiceOffert(),
      id: this.editForm.get(['id'])!.value,
      dureePlafond: this.editForm.get(['dureePlafond'])!.value,
      plafondActe: this.editForm.get(['plafondActe'])!.value,
      plafondParPeriode: this.editForm.get(['plafondParPeriode'])!.value,
      paquetSoin: this.editForm.get(['paquetSoin'])!.value,
    };
  }
}

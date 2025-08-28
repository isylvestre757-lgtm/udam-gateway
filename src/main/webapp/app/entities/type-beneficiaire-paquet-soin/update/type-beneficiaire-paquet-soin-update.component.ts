import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { ITypeBeneficiairePaquetSoin, TypeBeneficiairePaquetSoin } from '../type-beneficiaire-paquet-soin.model';
import { TypeBeneficiairePaquetSoinService } from '../service/type-beneficiaire-paquet-soin.service';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';

@Component({
  selector: 'jhi-type-beneficiaire-paquet-soin-update',
  templateUrl: './type-beneficiaire-paquet-soin-update.component.html',
})
export class TypeBeneficiairePaquetSoinUpdateComponent implements OnInit {
  isSaving = false;

  typeBeneficiairesSharedCollection: ITypeBeneficiaire[] = [];

  editForm = this.fb.group({
    id: [],
    dureePlafond: [],
    plafondActe: [],
    plafondParPeriode: [],
    TypeBeneficiaire: [],
  });

  constructor(
    protected typeBeneficiaireService: TypeBeneficiaireService,
    protected typeBeneficiairePaquetSoinService: TypeBeneficiairePaquetSoinService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ typeBeneficiairePaquetSoin }) => {
      this.updateForm(typeBeneficiairePaquetSoin);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const typeBeneficiairePaquetSoin = this.createFromForm();
    if (typeBeneficiairePaquetSoin.id !== undefined) {
      this.subscribeToSaveResponse(this.typeBeneficiairePaquetSoinService.update(typeBeneficiairePaquetSoin));
    } else {
      this.subscribeToSaveResponse(this.typeBeneficiairePaquetSoinService.create(typeBeneficiairePaquetSoin));
    }
  }

  trackTypeBeneficiaireById(index: number, item: ITypeBeneficiaire): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeBeneficiairePaquetSoin>>): void {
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

  protected updateForm(typeBeneficiairePaquetSoin: ITypeBeneficiairePaquetSoin): void {
    this.editForm.patchValue({
      id: typeBeneficiairePaquetSoin.id,
      //dureePlafond: typeBeneficiairePaquetSoin.dureePlafond,
      //plafondActe: typeBeneficiairePaquetSoin.plafondActe,
      //plafondParPeriode: typeBeneficiairePaquetSoin.plafondParPeriode,
      typeBeneficiaire: typeBeneficiairePaquetSoin.typeBeneficiaire,
    });

    this.typeBeneficiairesSharedCollection = this.typeBeneficiaireService.addTypeBeneficiaireToCollectionIfMissing(
      this.typeBeneficiairesSharedCollection,
      typeBeneficiairePaquetSoin.typeBeneficiaire
    );
  }

  protected loadRelationshipsOptions(): void {
    this.typeBeneficiaireService
      .query()
      .pipe(map((res: HttpResponse<ITypeBeneficiaire[]>) => res.body ?? []))
      .pipe(
        map((typeBeneficiaires: ITypeBeneficiaire[]) =>
          this.typeBeneficiaireService.addTypeBeneficiaireToCollectionIfMissing(
            typeBeneficiaires,
            this.editForm.get('typeBeneficiaire')!.value
          )
        )
      )
      .subscribe((typeBeneficiaires: ITypeBeneficiaire[]) => (this.typeBeneficiairesSharedCollection = typeBeneficiaires));
  }

  protected createFromForm(): ITypeBeneficiairePaquetSoin {
    return {
      ...new TypeBeneficiairePaquetSoin(),
      id: this.editForm.get(['id'])!.value,
      // dureePlafond: this.editForm.get(['dureePlafond'])!.value,
      //plafondActe: this.editForm.get(['plafondActe'])!.value,
      // plafondParPeriode: this.editForm.get(['plafondParPeriode'])!.value,
      typeBeneficiaire: this.editForm.get(['typeBeneficiaire'])!.value,
    };
  }
}

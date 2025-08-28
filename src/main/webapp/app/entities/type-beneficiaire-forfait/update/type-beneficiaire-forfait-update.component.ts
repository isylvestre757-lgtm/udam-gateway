import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';
import { ITypeBeneficiaireForfait, TypeBeneficiaireForfait } from '../type-beneficiaire-forfait.model';
import { TypeBeneficiaireForfaitService } from '../service/type-beneficiaire-forfait.service';

@Component({
  selector: 'jhi-type-beneficiaire-paquet-soin-update',
  templateUrl: './type-beneficiaire-paquet-soin-update.component.html',
})
export class TypeBeneficiaireForfaitUpdateComponent implements OnInit {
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
    protected typeBeneficiaireForfaitService: TypeBeneficiaireForfaitService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ typeBeneficiaireForfait }) => {
      this.updateForm(typeBeneficiaireForfait);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const typeBeneficiaireForfait = this.createFromForm();
    if (typeBeneficiaireForfait.id !== undefined) {
      this.subscribeToSaveResponse(this.typeBeneficiaireForfaitService.update(typeBeneficiaireForfait));
    } else {
      this.subscribeToSaveResponse(this.typeBeneficiaireForfaitService.create(typeBeneficiaireForfait));
    }
  }

  trackTypeBeneficiaireById(index: number, item: ITypeBeneficiaire): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeBeneficiaireForfait>>): void {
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

  protected updateForm(typeBeneficiaireForfait: ITypeBeneficiaireForfait): void {
    this.editForm.patchValue({
      id: typeBeneficiaireForfait.id,
      //dureePlafond: typeBeneficiaireForfait.dureePlafond,
      //plafondActe: typeBeneficiaireForfait.plafondActe,
      //plafondParPeriode: typeBeneficiaireForfait.plafondParPeriode,
      typeBeneficiaire: typeBeneficiaireForfait.typeBeneficiaire,
    });

    this.typeBeneficiairesSharedCollection = this.typeBeneficiaireService.addTypeBeneficiaireToCollectionIfMissing(
      this.typeBeneficiairesSharedCollection,
      typeBeneficiaireForfait.typeBeneficiaire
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

  protected createFromForm(): ITypeBeneficiaireForfait {
    return {
      ...new TypeBeneficiaireForfait(),
      id: this.editForm.get(['id'])!.value,
      // dureePlafond: this.editForm.get(['dureePlafond'])!.value,
      //plafondActe: this.editForm.get(['plafondActe'])!.value,
      // plafondParPeriode: this.editForm.get(['plafondParPeriode'])!.value,
      typeBeneficiaire: this.editForm.get(['typeBeneficiaire'])!.value,
    };
  }
}

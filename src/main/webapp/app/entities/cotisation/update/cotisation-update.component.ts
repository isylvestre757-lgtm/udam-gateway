import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { ICotisation, Cotisation } from '../cotisation.model';
import { CotisationService } from '../service/cotisation.service';
import { ITypeCotisation } from 'app/entities/type-cotisation/type-cotisation.model';
import { TypeCotisationService } from 'app/entities/type-cotisation/service/type-cotisation.service';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { TypeBeneficiaireService } from 'app/entities/type-beneficiaire/service/type-beneficiaire.service';
import { IIntervalle } from 'app/entities/intervalle/intervalle.model';
import { IntervalleService } from 'app/entities/intervalle/service/intervalle.service';
import { IGroupe } from 'app/entities/groupe/groupe.model';
import { GroupeService } from 'app/entities/groupe/service/groupe.service';

@Component({
  selector: 'jhi-cotisation-update',
  templateUrl: './cotisation-update.component.html',
})
export class CotisationUpdateComponent implements OnInit {
  isSaving = false;

  typeBeneficiairesSharedCollection: ITypeBeneficiaire[] = [];

  intervallesSharedCollection: IIntervalle[] = [];

  groupesSharedCollection: IGroupe[] = [];

  editForm = this.fb.group({
    id: [],
    nbrMembre: [],
    montant: [],
    totalAPayer: [],
    dateDebut: [],
    dateFin: [],
    delaiObservation: [],
    structureId: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
    ecritureComptable: [],
    estPaye: [],
    natureOperation: [],
    intervalle: [],
    typeBeneficiaire: [],
    groupe: [],
  });

  constructor(
    protected cotisationService: CotisationService,
    protected typeCotisationService: TypeCotisationService,
    protected typeBeneficiaireService: TypeBeneficiaireService,
    protected intervalleService: IntervalleService,
    protected groupeService: GroupeService,

    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ cotisation }) => {
      if (cotisation.id === undefined) {
        const today = dayjs().startOf('day');
        cotisation.dateDebut = today;
        cotisation.dateFin = today;
        cotisation.dateInsert = today;
        cotisation.dateUpdate = today;
      }

      this.updateForm(cotisation);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const cotisation = this.createFromForm();
    /* if (cotisation.id !== undefined) {
      //this.subscribeToSaveResponse(this.cotisationService.update(cotisation));
    } else {
     // this.subscribeToSaveResponse(this.cotisationService.create(cotisation));
    }*/
  }

  trackTypeCotisationById(index: number, item: ITypeCotisation): number {
    return item.id!;
  }
  trackIntervalleById(index: number, item: IIntervalle): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ICotisation>>): void {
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

  protected updateForm(cotisation: ICotisation): void {
    this.editForm.patchValue({
      id: cotisation.id,
      montant: cotisation.montant,
      dateDebut: cotisation.dateDebut ? cotisation.dateDebut.format(DATE_TIME_FORMAT) : null,
      dateFin: cotisation.dateFin ? cotisation.dateFin.format(DATE_TIME_FORMAT) : null,
      delaiObservation: cotisation.delaiObservation,
      structureId: cotisation.structureId,
      userInsertId: cotisation.userInsertId,
      userUpdateId: cotisation.userUpdateId,
      dateInsert: cotisation.dateInsert ? cotisation.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: cotisation.dateUpdate ? cotisation.dateUpdate.format(DATE_TIME_FORMAT) : null,

      ecritureComptable: cotisation.ecritureComptable,
      estPaye: cotisation.estPaye,
      natureOperation: cotisation.natureOperation,
      typeBeneficiaire: cotisation.typeBeneficiaire,
    });

    this.typeBeneficiairesSharedCollection = this.typeBeneficiaireService.addTypeBeneficiaireToCollectionIfMissing(
      this.typeBeneficiairesSharedCollection,
      cotisation.typeBeneficiaire
    );
    this.intervallesSharedCollection = this.intervalleService.addIntervalleToCollectionIfMissing(this.intervallesSharedCollection);

    //  this.groupesSharedCollection = this.groupeService.addGroupeToCollectionIfMissing(this.groupesSharedCollection, cotisation.groupe);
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

    this.intervalleService
      .query()
      .pipe(map((res: HttpResponse<IIntervalle[]>) => res.body ?? []))
      .pipe(
        map((intervalles: IIntervalle[]) =>
          this.intervalleService.addIntervalleToCollectionIfMissing(intervalles, this.editForm.get('intervalle')!.value)
        )
      )
      .subscribe((intervalles: IIntervalle[]) => (this.intervallesSharedCollection = intervalles));

    this.groupeService
      .query()
      .pipe(map((res: HttpResponse<IGroupe[]>) => res.body ?? []))
      .pipe(
        map((groupes: IGroupe[]) => this.intervalleService.addIntervalleToCollectionIfMissing(groupes, this.editForm.get('groupe')!.value))
      )
      .subscribe((groupes: IGroupe[]) => (this.groupesSharedCollection = groupes));
  }

  protected createFromForm(): ICotisation {
    return {
      ...new Cotisation(),
      id: this.editForm.get(['id'])!.value,
      montant: this.editForm.get(['montant'])!.value,
      dateDebut: this.editForm.get(['dateDebut'])!.value ? dayjs(this.editForm.get(['dateDebut'])!.value, DATE_TIME_FORMAT) : undefined,
      dateFin: this.editForm.get(['dateFin'])!.value ? dayjs(this.editForm.get(['dateFin'])!.value, DATE_TIME_FORMAT) : undefined,
      structureId: this.editForm.get(['structureId'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
      ecritureComptable: this.editForm.get(['ecritureComptable'])!.value,
      estPaye: this.editForm.get(['estPaye'])!.value,
      natureOperation: this.editForm.get(['natureOperation'])!.value,
      typeBeneficiaire: this.editForm.get(['typeBeneficiaire'])!.value,
      delaiObservation: this.editForm.get(['delaiObservation'])!.value,
    };
  }
}

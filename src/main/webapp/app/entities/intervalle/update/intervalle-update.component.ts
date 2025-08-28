import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { IIntervalle, Intervalle } from '../intervalle.model';
import { IntervalleService } from '../service/intervalle.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ITypeCotisation } from 'app/entities/type-cotisation/type-cotisation.model';
import { TypeCotisationService } from 'app/entities/type-cotisation/service/type-cotisation.service';
import { IntervalleDeleteDialogComponent } from 'app/entities/intervalle/delete/intervalle-delete-dialog.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'jhi-intervalle-update',
  templateUrl: './intervalle-update.component.html',
})
export class IntervalleUpdateComponent implements OnInit {
  isSaving = false;
  intervalle: any;
  listIntervalle: any;
  typeCotisationsSharedCollection: ITypeCotisation[] = [];
  editForm = this.fb.group({
    id: [],
    libelle: [],
    nbrMembreMin: [],
    nbrMembreMax: [],
    prixUnitraire: [],
    typeCotisation: [],
    structureId: [],
    userInsertId: [],
    userUpdateId: [],
    dateInsert: [],
    dateUpdate: [],
  });

  constructor(
    protected intervalleService: IntervalleService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder,
    protected typeCotisationService: TypeCotisationService,
    private stateStorageService: StateStorageService,
    protected modalService: NgbModal
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ intervalle }) => {
      if (intervalle.id === undefined) {
        const today = dayjs().startOf('day');
        intervalle.dateInsert = today;
        intervalle.dateUpdate = today;
        this.intervalle = intervalle;
      } else {
        this.intervalle = intervalle;
      }

      this.updateForm(intervalle);
    });
    this.loadRelationshipsOptions();
  }

  previousState(): void {
    window.history.back();
  }

  trackTypeCotisationById(index: number, item: ITypeCotisation): number {
    return item.id!;
  }
  getListIntervalle(typeCotisationId: any): any {
    this.intervalleService
      .getIntervalleByTypeCotisation(this.stateStorageService.getUserInfos().idStructure!, typeCotisationId)
      .subscribe((resultat: any) => {
        this.listIntervalle = resultat.body;
        let Max = 1;
        if (this.listIntervalle.length > 0) {
          for (let i = 0; i <= this.listIntervalle.length; i++) {
            Max = this.listIntervalle[i].nbrMembreMax;
            this.editForm.patchValue({
              nbrMembreMin: Max + 1,
            });
          }
        } else {
          this.editForm.patchValue({
            nbrMembreMin: 1,
          });
        }
      });
  }

  delete(intervalle: IIntervalle): void {
    const modalRef = this.modalService.open(IntervalleDeleteDialogComponent, { size: 'lg', backdrop: 'static', centered: true });
    modalRef.componentInstance.intervalle = intervalle;
  }

  save(): void {
    this.isSaving = true;
    const intervalle = this.createFromForm();
    if (intervalle.id !== undefined) {
      this.subscribeToSaveResponse(this.intervalleService.update(intervalle));
    } else {
      this.subscribeToSaveResponse(this.intervalleService.create(intervalle));
    }
  }

  protected loadRelationshipsOptions(): void {
    this.typeCotisationService
      .query()
      .pipe(map((res: HttpResponse<ITypeCotisation[]>) => res.body ?? []))
      .pipe(
        map((typeCotisations: ITypeCotisation[]) =>
          this.typeCotisationService.addTypeCotisationToCollectionIfMissing(typeCotisations, this.editForm.get('typeCotisation')!.value)
        )
      )
      .subscribe((typeCotisations: ITypeCotisation[]) => (this.typeCotisationsSharedCollection = typeCotisations));
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IIntervalle>>): void {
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

  protected updateForm(intervalle: IIntervalle): void {
    this.editForm.patchValue({
      id: intervalle.id,
      libelle: intervalle.libelle,
      nbrMembreMin: intervalle.nbrMembreMin,
      nbrMembreMax: intervalle.nbrMembreMax,
      prixUnitraire: intervalle.prixUnitraire,
      typeCotisation: intervalle.typeCotisation,
      structureId: this.stateStorageService.getUserInfos().idStructure,
      userInsertId: intervalle.userInsertId,
      userUpdateId: intervalle.userUpdateId,
      dateInsert: intervalle.dateInsert ? intervalle.dateInsert.format(DATE_TIME_FORMAT) : null,
      dateUpdate: intervalle.dateUpdate ? intervalle.dateUpdate.format(DATE_TIME_FORMAT) : null,
    });
  }

  protected createFromForm(): IIntervalle {
    return {
      ...new Intervalle(),
      id: this.editForm.get(['id'])!.value,
      libelle: this.editForm.get(['libelle'])!.value,
      nbrMembreMin: this.editForm.get(['nbrMembreMin'])!.value,
      nbrMembreMax: this.editForm.get(['nbrMembreMax'])!.value,
      prixUnitraire: this.editForm.get(['prixUnitraire'])!.value,
      structureId: this.stateStorageService.getUserInfos().idStructure,
      typeCotisation: this.editForm.get(['typeCotisation'])!.value,
      userInsertId: this.editForm.get(['userInsertId'])!.value,
      userUpdateId: this.editForm.get(['userUpdateId'])!.value,
      dateInsert: this.editForm.get(['dateInsert'])!.value ? dayjs(this.editForm.get(['dateInsert'])!.value, DATE_TIME_FORMAT) : undefined,
      dateUpdate: this.editForm.get(['dateUpdate'])!.value ? dayjs(this.editForm.get(['dateUpdate'])!.value, DATE_TIME_FORMAT) : undefined,
    };
  }
}

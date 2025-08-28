import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import * as dayjs from 'dayjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';

import { IHistorique, Historique } from '../historique.model';
import { HistoriqueService } from '../service/historique.service';

@Component({
  selector: 'jhi-historique-update',
  templateUrl: './historique-update.component.html',
})
export class HistoriqueUpdateComponent implements OnInit {
  isSaving = false;

  editForm = this.fb.group({
    id: [],
    beneficiaire: [],
    beneficiaireId: [],
    dateAjout: [],
    structureId: [],
    groupeAdhesion: [],
    dateDebutC: [],
    dateFinC: [],
  });

  constructor(protected historiqueService: HistoriqueService, protected activatedRoute: ActivatedRoute, protected fb: FormBuilder) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ historique }) => {
      if (historique.id === undefined) {
        const today = dayjs().startOf('day');
        historique.dateAjout = today;
      }

      this.updateForm(historique);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const historique = this.createFromForm();
    if (historique.id !== undefined) {
      this.subscribeToSaveResponse(this.historiqueService.update(historique));
    } else {
      this.subscribeToSaveResponse(this.historiqueService.create(historique));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IHistorique>>): void {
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

  protected updateForm(historique: IHistorique): void {
    this.editForm.patchValue({
      id: historique.id,
      beneficiaire: historique.beneficiaire,
      beneficiaireId: historique.beneficiaireId,
      dateAjout: historique.dateAjout ? historique.dateAjout.format(DATE_TIME_FORMAT) : null,
      structureId: historique.structureId,
      groupeAdhesion: historique.groupeAdhesion,
      dateDebutC: historique.dateDebutC,
      dateFinC: historique.dateFinC,
    });
  }

  protected createFromForm(): IHistorique {
    return {
      ...new Historique(),
      id: this.editForm.get(['id'])!.value,
      beneficiaire: this.editForm.get(['beneficiaire'])!.value,
      beneficiaireId: this.editForm.get(['beneficiaireId'])!.value,
      dateAjout: this.editForm.get(['dateAjout'])!.value ? dayjs(this.editForm.get(['dateAjout'])!.value, DATE_TIME_FORMAT) : undefined,
      structureId: this.editForm.get(['structureId'])!.value,
      groupeAdhesion: this.editForm.get(['groupeAdhesion'])!.value,
      dateDebutC: this.editForm.get(['dateDebutC'])!.value,
      dateFinC: this.editForm.get(['dateFinC'])!.value,
    };
  }
}

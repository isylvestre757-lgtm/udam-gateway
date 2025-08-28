import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ExerciceService } from './exercice.service';
import { EtatExercice, IExercice } from './model/exercice.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';

import { NgbDateParserFormatter } from '@ng-bootstrap/ng-bootstrap';
import { NgbDateFRParserFormatter } from 'app/shared/date/dateformat';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'jhi-exercice-update',
  templateUrl: './exercice-update.component.html',
  styleUrls: ['./exercice.scss'],
  providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }],
})
export class ExerciceUpdateComponent implements OnInit {
  exercice!: IExercice;
  isSaving?: boolean;
  dateDebutDp: any;
  dateFinDp: any;
  id_structure_connect?: number;

  constructor(
    protected exerciceService: ExerciceService,
    protected activatedRoute: ActivatedRoute,
    protected stateStorageService: StateStorageService
  ) {}

  ngOnInit(): void {
    this.exercice = {
      annee: '',
      dateDebut: null,
      dateFin: null,
    };
    this.isSaving = false;
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure;
    this.activatedRoute.data.subscribe(({ exercice }) => {
      this.exercice = exercice;
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    if (this.exercice) {
      this.isSaving = true;
      this.exercice.structureId = this.id_structure_connect;
      if (this.exercice.id !== undefined) {
        this.subscribeToSaveResponse(this.exerciceService.update(this.exercice));
      } else {
        this.exercice.etat = EtatExercice.FERME;
        this.subscribeToSaveResponse(this.exerciceService.create(this.exercice));
      }
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IExercice>>): void {
    result.subscribe(
      (res: HttpResponse<IExercice>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.previousState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }
}

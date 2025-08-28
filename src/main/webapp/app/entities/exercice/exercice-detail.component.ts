import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IExercice } from './model/exercice.model';

@Component({
  selector: 'jhi-exercice-detail',
  templateUrl: './exercice-detail.component.html',
})
export class ExerciceDetailComponent implements OnInit {
  exercice?: IExercice;

  constructor(protected activatedRoute: ActivatedRoute, public datepipe: DatePipe) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ exercice }) => {
      this.exercice = exercice;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

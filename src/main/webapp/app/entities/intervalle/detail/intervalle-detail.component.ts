import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IIntervalle } from '../intervalle.model';

@Component({
  selector: 'jhi-intervalle-detail',
  templateUrl: './intervalle-detail.component.html',
})
export class IntervalleDetailComponent implements OnInit {
  intervalle: IIntervalle | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ intervalle }) => {
      this.intervalle = intervalle;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

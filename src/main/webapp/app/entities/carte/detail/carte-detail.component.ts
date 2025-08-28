import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ICarte } from '../carte.model';

@Component({
  selector: 'jhi-carte-detail',
  templateUrl: './carte-detail.component.html',
})
export class CarteDetailComponent implements OnInit {
  carte: ICarte | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ carte }) => {
      this.carte = carte;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

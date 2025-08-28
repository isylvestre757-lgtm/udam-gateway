import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IParrain } from './parrain.model';

@Component({
  selector: 'jhi-parrain-detail',
  templateUrl: './parrain-detail.component.html',
})
export class ParrainDetailComponent implements OnInit {
  parrain?: IParrain;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ parrain }) => {
      this.parrain = parrain;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

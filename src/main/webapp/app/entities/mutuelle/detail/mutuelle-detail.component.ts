import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IMutuelle } from '../mutuelle.model';

@Component({
  selector: 'jhi-mutuelle-detail',
  templateUrl: './mutuelle-detail.component.html',
})
export class MutuelleDetailComponent implements OnInit {
  mutuelle: IMutuelle | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ mutuelle }) => {
      this.mutuelle = mutuelle;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

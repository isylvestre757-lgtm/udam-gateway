import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IVisite } from '../visite.model';

@Component({
  selector: 'jhi-visite-detail',
  templateUrl: './visite-detail.component.html',
})
export class VisiteDetailComponent implements OnInit {
  visite: IVisite | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ visite }) => {
      this.visite = visite;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

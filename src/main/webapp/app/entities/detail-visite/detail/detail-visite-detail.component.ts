import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IDetailVisite } from '../detail-visite.model';

@Component({
  selector: 'jhi-detail-visite-detail',
  templateUrl: './detail-visite-detail.component.html',
})
export class DetailVisiteDetailComponent implements OnInit {
  detailVisite: IDetailVisite | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ detailVisite }) => {
      this.detailVisite = detailVisite;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

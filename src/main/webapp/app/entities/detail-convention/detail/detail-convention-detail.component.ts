import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IDetailConvention } from '../detail-convention.model';

@Component({
  selector: 'jhi-detail-convention-detail',
  templateUrl: './detail-convention-detail.component.html',
})
export class DetailConventionDetailComponent implements OnInit {
  detailConvention: IDetailConvention | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ detailConvention }) => {
      this.detailConvention = detailConvention;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

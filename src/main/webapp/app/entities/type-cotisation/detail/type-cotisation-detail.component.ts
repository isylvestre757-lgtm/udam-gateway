import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypeCotisation } from '../type-cotisation.model';

@Component({
  selector: 'jhi-type-cotisation-detail',
  templateUrl: './type-cotisation-detail.component.html',
})
export class TypeCotisationDetailComponent implements OnInit {
  typeCotisation: ITypeCotisation | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ typeCotisation }) => {
      this.typeCotisation = typeCotisation;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypeTraitement } from '../type-traitement.model';

@Component({
  selector: 'jhi-type-traitement-detail',
  templateUrl: './type-traitement-detail.component.html',
})
export class TypeTraitementDetailComponent implements OnInit {
  typeTraitement: ITypeTraitement | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ typeTraitement }) => {
      this.typeTraitement = typeTraitement;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITraitementOrdonnance } from '../traitement-ordonnance.model';

@Component({
  selector: 'jhi-traitement-ordonnance-detail',
  templateUrl: './traitement-ordonnance-detail.component.html',
})
export class TraitementOrdonnanceDetailComponent implements OnInit {
  traitementOrdonnance: ITraitementOrdonnance | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ traitementOrdonnance }) => {
      this.traitementOrdonnance = traitementOrdonnance;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

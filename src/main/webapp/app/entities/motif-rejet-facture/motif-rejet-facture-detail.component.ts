import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IMotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';

@Component({
  selector: 'jhi-motif-rejet-facture-detail',
  templateUrl: './motif-rejet-facture-detail.component.html',
})
export class MotifRejetFactureDetailComponent implements OnInit {
  motifRejetFacture!: IMotifRejetFacture;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ motifRejetFacture }) => {
      this.motifRejetFacture = motifRejetFacture;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

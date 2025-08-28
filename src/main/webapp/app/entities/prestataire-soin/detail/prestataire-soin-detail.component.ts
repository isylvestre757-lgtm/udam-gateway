import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IPrestataireSoin } from '../prestataire-soin.model';

@Component({
  selector: 'jhi-prestataire-soin-detail',
  templateUrl: './prestataire-soin-detail.component.html',
})
export class PrestataireSoinDetailComponent implements OnInit {
  prestataireSoin: IPrestataireSoin | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ prestataireSoin }) => {
      this.prestataireSoin = prestataireSoin;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IPaquetSoinServiceOffert } from '../paquet-soin-service-offert.model';

@Component({
  selector: 'jhi-paquet-soin-service-offert-detail',
  templateUrl: './paquet-soin-service-offert-detail.component.html',
})
export class PaquetSoinServiceOffertDetailComponent implements OnInit {
  paquetSoinServiceOffert: IPaquetSoinServiceOffert | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ paquetSoinServiceOffert }) => {
      this.paquetSoinServiceOffert = paquetSoinServiceOffert;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IPaiementAchat } from './model/paiement-achat.model';

@Component({
  selector: 'jhi-paiement-achat-detail',
  templateUrl: './paiement-achat-detail.component.html',
})
export class PaiementAchatDetailComponent implements OnInit {
  paiementAchat?: IPaiementAchat;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ paiementAchat }) => {
      this.paiementAchat = paiementAchat;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

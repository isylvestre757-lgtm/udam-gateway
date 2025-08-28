import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IBonPharmacie } from '../bon-pharmacie.model';

@Component({
  selector: 'jhi-bon-pharmacie-detail',
  templateUrl: './bon-pharmacie-detail.component.html',
})
export class BonPharmacieDetailComponent implements OnInit {
  bonPharmacie: IBonPharmacie | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ bonPharmacie }) => {
      this.bonPharmacie = bonPharmacie;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

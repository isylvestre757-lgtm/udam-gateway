import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IPharmacie } from '../pharmacie.model';

@Component({
  selector: 'jhi-pharmacie-detail',
  templateUrl: './pharmacie-detail.component.html',
})
export class PharmacieDetailComponent implements OnInit {
  pharmacie: IPharmacie | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ pharmacie }) => {
      this.pharmacie = pharmacie;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

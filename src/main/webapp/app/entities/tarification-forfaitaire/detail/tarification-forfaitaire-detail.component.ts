import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITarificationForfaitaire } from '../tarification-forfaitaire.model';

@Component({
  selector: 'jhi-tarification-forfaitaire-detail',
  templateUrl: './tarification-forfaitaire-detail.component.html',
})
export class TarificationForfaitaireDetailComponent implements OnInit {
  tarificationForfaitaire: ITarificationForfaitaire | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ tarificationForfaitaire }) => {
      this.tarificationForfaitaire = tarificationForfaitaire;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

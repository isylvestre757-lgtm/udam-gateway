import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITitulaire } from '../titulaire.model';

@Component({
  selector: 'jhi-titulaire-detail',
  templateUrl: './titulaire-detail.component.html',
})
export class TitulaireDetailComponent implements OnInit {
  titulaire: ITitulaire | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ titulaire }) => {
      this.titulaire = titulaire;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

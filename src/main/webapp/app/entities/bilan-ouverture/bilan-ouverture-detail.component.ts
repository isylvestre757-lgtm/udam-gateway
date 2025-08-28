import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IBilanOuverture } from './model/bilan-ouverture.model';

@Component({
  selector: 'jhi-bilan-ouverture-detail',
  templateUrl: './bilan-ouverture-detail.component.html',
})
export class BilanOuvertureDetailComponent implements OnInit {
  bilanOuverture!: IBilanOuverture;

  constructor(protected activatedRoute: ActivatedRoute, public datepipe: DatePipe) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ bilanOuverture }) => {
      this.bilanOuverture = bilanOuverture;
      /** Formatage du montant. Ex: 100 000 */
      // this.bilanOuverture.montant = this.formatMillier(this.bilanOuverture.montant);
    });
  }

  previousState(): void {
    window.history.back();
  }
}

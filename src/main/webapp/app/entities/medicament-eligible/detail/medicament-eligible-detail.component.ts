import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IMedicamentEligible } from '../medicament-eligible.model';

@Component({
  selector: 'jhi-medicament-eligible-detail',
  templateUrl: './medicament-eligible-detail.component.html',
})
export class MedicamentEligibleDetailComponent implements OnInit {
  medicamentEligible: IMedicamentEligible | null = null;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ medicamentEligible }) => {
      this.medicamentEligible = medicamentEligible;
      console.log('this.medicamentEligible', this.medicamentEligible);
    });
  }

  previousState(): void {
    window.history.back();
  }
}

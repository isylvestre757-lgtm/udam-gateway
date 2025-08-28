import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ITypePlanComptable } from './model/type-plan-comptable.model';

@Component({
  selector: 'jhi-type-plan-comptable-detail',
  templateUrl: './type-plan-comptable-detail.component.html',
})
export class TypePlanComptableDetailComponent implements OnInit {
  typePlanComptable?: ITypePlanComptable;

  constructor(protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ typePlanComptable }) => {
      this.typePlanComptable = typePlanComptable;
    });
  }

  previousState(): void {
    window.history.back();
  }
}

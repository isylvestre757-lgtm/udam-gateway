import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TypePlanComptableService } from './type-plan-comptable.service';
import { ITypePlanComptable } from './model/type-plan-comptable.model';

@Component({
  selector: 'jhi-type-plan-comptable-update',
  templateUrl: './type-plan-comptable-update.component.html',
})
export class TypePlanComptableUpdateComponent implements OnInit {
  typePlanComptable!: ITypePlanComptable;
  isSaving?: boolean;

  constructor(protected typePlanComptableService: TypePlanComptableService, protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.isSaving = false;
    console.log('   !!!!!!!!++++++++++!!!!!!!!!  ', this.typePlanComptable);
    this.activatedRoute.data.subscribe(({ typePlanComptable }) => {
      this.typePlanComptable = typePlanComptable;
      console.log('   !!!!!!!!++++++++++!!!!!!!!!  ', this.typePlanComptable);
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    if (this.typePlanComptable.id !== undefined) {
      this.subscribeToSaveResponse(this.typePlanComptableService.update(this.typePlanComptable));
    } else {
      this.subscribeToSaveResponse(this.typePlanComptableService.create(this.typePlanComptable));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypePlanComptable>>): void {
    result.subscribe();
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.previousState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }
}

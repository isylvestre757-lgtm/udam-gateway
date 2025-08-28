import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IMotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';
import { MotifRejetFactureService } from './motif-rejet-facture.service';

@Component({
  selector: 'jhi-motif-rejet-facture-update',
  templateUrl: './motif-rejet-facture-update.component.html',
})
export class MotifRejetFactureUpdateComponent implements OnInit {
  motifRejetFacture!: IMotifRejetFacture;
  isSaving!: boolean;

  constructor(protected motifRejetFactureService: MotifRejetFactureService, protected activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.isSaving = false;
    this.activatedRoute.data.subscribe(({ motifRejetFacture }) => {
      this.motifRejetFacture = motifRejetFacture;
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    if (this.motifRejetFacture.id !== undefined) {
      this.subscribeToSaveResponse(this.motifRejetFactureService.update(this.motifRejetFacture));
    } else {
      this.subscribeToSaveResponse(this.motifRejetFactureService.create(this.motifRejetFacture));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IMotifRejetFacture>>) {
    result.subscribe(
      (res: HttpResponse<IMotifRejetFacture>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.previousState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }
}

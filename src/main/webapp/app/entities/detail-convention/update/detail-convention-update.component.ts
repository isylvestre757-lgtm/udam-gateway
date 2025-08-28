import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { IDetailConvention, DetailConvention } from '../detail-convention.model';
import { DetailConventionService } from '../service/detail-convention.service';
import { IConvention } from 'app/entities/convention/convention.model';
import { ConventionService } from 'app/entities/convention/service/convention.service';

@Component({
  selector: 'jhi-detail-convention-update',
  templateUrl: './detail-convention-update.component.html',
})
export class DetailConventionUpdateComponent implements OnInit {
  isSaving = false;

  conventionsSharedCollection: IConvention[] = [];

  editForm = this.fb.group({
    id: [],
    convention: [],
  });

  constructor(
    protected detailConventionService: DetailConventionService,
    protected conventionService: ConventionService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ detailConvention }) => {
      this.updateForm(detailConvention);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const detailConvention = this.createFromForm();
    if (detailConvention.id !== undefined) {
      this.subscribeToSaveResponse(this.detailConventionService.update(detailConvention));
    } else {
      this.subscribeToSaveResponse(this.detailConventionService.create(detailConvention));
    }
  }

  trackConventionById(index: number, item: IConvention): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IDetailConvention>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe(
      () => this.onSaveSuccess(),
      () => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(detailConvention: IDetailConvention): void {
    this.editForm.patchValue({
      id: detailConvention.id,
      convention: detailConvention.convention,
    });

    this.conventionsSharedCollection = this.conventionService.addConventionToCollectionIfMissing(
      this.conventionsSharedCollection,
      detailConvention.convention
    );
  }

  protected loadRelationshipsOptions(): void {
    this.conventionService
      .query()
      .pipe(map((res: HttpResponse<IConvention[]>) => res.body ?? []))
      .pipe(
        map((conventions: IConvention[]) =>
          this.conventionService.addConventionToCollectionIfMissing(conventions, this.editForm.get('convention')!.value)
        )
      )
      .subscribe((conventions: IConvention[]) => (this.conventionsSharedCollection = conventions));
  }

  protected createFromForm(): IDetailConvention {
    return {
      ...new DetailConvention(),
      id: this.editForm.get(['id'])!.value,
      convention: this.editForm.get(['convention'])!.value,
    };
  }
}

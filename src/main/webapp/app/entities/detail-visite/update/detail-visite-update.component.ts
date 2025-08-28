import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { IDetailVisite, DetailVisite } from '../detail-visite.model';
import { DetailVisiteService } from '../service/detail-visite.service';
import { IVisite } from 'app/entities/visite/visite.model';
import { VisiteService } from 'app/entities/visite/service/visite.service';

@Component({
  selector: 'jhi-detail-visite-update',
  templateUrl: './detail-visite-update.component.html',
})
export class DetailVisiteUpdateComponent implements OnInit {
  isSaving = false;

  visitesSharedCollection: IVisite[] = [];

  editForm = this.fb.group({
    id: [],
    visite: [],
  });

  constructor(
    protected detailVisiteService: DetailVisiteService,
    protected visiteService: VisiteService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ detailVisite }) => {
      this.updateForm(detailVisite);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const detailVisite = this.createFromForm();
    if (detailVisite.id !== undefined) {
      this.subscribeToSaveResponse(this.detailVisiteService.update(detailVisite));
    } else {
      this.subscribeToSaveResponse(this.detailVisiteService.create(detailVisite));
    }
  }

  trackVisiteById(index: number, item: IVisite): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IDetailVisite>>): void {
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

  protected updateForm(detailVisite: IDetailVisite): void {
    this.editForm.patchValue({
      id: detailVisite.id,
      visite: detailVisite.visite,
    });

    this.visitesSharedCollection = this.visiteService.addVisiteToCollectionIfMissing(this.visitesSharedCollection, detailVisite.visite);
  }

  protected loadRelationshipsOptions(): void {
    this.visiteService
      .query()
      .pipe(map((res: HttpResponse<IVisite[]>) => res.body ?? []))
      .pipe(map((visites: IVisite[]) => this.visiteService.addVisiteToCollectionIfMissing(visites, this.editForm.get('visite')!.value)))
      .subscribe((visites: IVisite[]) => (this.visitesSharedCollection = visites));
  }

  protected createFromForm(): IDetailVisite {
    return {
      ...new DetailVisite(),
      id: this.editForm.get(['id'])!.value,
      visite: this.editForm.get(['visite'])!.value,
    };
  }
}

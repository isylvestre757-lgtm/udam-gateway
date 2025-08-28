import { Component, OnInit } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { IServiceOffertConvention, ServiceOffertConvention } from '../service-offert-convention.model';
import { ServiceOffertConventionService } from '../service/service-offert-convention.service';
import { IConvention } from 'app/entities/convention/convention.model';
import { ConventionService } from 'app/entities/convention/service/convention.service';
import { IPaquetSoinServiceOffert } from 'app/entities/paquet-soin-service-offert/paquet-soin-service-offert.model';
import { PaquetSoinServiceOffertService } from 'app/entities/paquet-soin-service-offert/service/paquet-soin-service-offert.service';

@Component({
  selector: 'jhi-service-offert-convention-update',
  templateUrl: './service-offert-convention-update.component.html',
})
export class ServiceOffertConventionUpdateComponent implements OnInit {
  isSaving = false;

  conventionsSharedCollection: IConvention[] = [];
  paquetSoinServiceOffertsSharedCollection: IPaquetSoinServiceOffert[] = [];

  editForm = this.fb.group({
    id: [],
    convention: [],
    paquetSoinServiceOffertId: [],
  });

  constructor(
    protected serviceOffertConventionService: ServiceOffertConventionService,
    protected conventionService: ConventionService,
    protected paquetSoinServiceOffertService: PaquetSoinServiceOffertService,
    protected activatedRoute: ActivatedRoute,
    protected fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ serviceOffertConvention }) => {
      this.updateForm(serviceOffertConvention);

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const serviceOffertConvention = this.createFromForm();
    if (serviceOffertConvention.id !== undefined) {
      this.subscribeToSaveResponse(this.serviceOffertConventionService.update(serviceOffertConvention));
    } else {
      this.subscribeToSaveResponse(this.serviceOffertConventionService.create(serviceOffertConvention));
    }
  }

  trackConventionById(index: number, item: IConvention): number {
    return item.id!;
  }

  trackPaquetSoinServiceOffertById(index: number, item: IPaquetSoinServiceOffert): number {
    return item.id!;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IServiceOffertConvention>>): void {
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

  protected updateForm(serviceOffertConvention: IServiceOffertConvention): void {
    this.editForm.patchValue({
      id: serviceOffertConvention.id,
      convention: serviceOffertConvention.convention,
      paquetSoinServiceOffertId: serviceOffertConvention.paquetSoinServiceOffertId,
    });

    this.conventionsSharedCollection = this.conventionService.addConventionToCollectionIfMissing(
      this.conventionsSharedCollection,
      serviceOffertConvention.convention
    );
    this.paquetSoinServiceOffertsSharedCollection = this.paquetSoinServiceOffertService.addPaquetSoinServiceOffertToCollectionIfMissing(
      this.paquetSoinServiceOffertsSharedCollection,
      serviceOffertConvention.paquetSoinServiceOffertId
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

    this.paquetSoinServiceOffertService
      .query()
      .pipe(map((res: HttpResponse<IPaquetSoinServiceOffert[]>) => res.body ?? []))
      .pipe(
        map((paquetSoinServiceOfferts: IPaquetSoinServiceOffert[]) =>
          this.paquetSoinServiceOffertService.addPaquetSoinServiceOffertToCollectionIfMissing(
            paquetSoinServiceOfferts,
            this.editForm.get('paquetSoinServiceOffertId')!.value
          )
        )
      )
      .subscribe(
        (paquetSoinServiceOfferts: IPaquetSoinServiceOffert[]) => (this.paquetSoinServiceOffertsSharedCollection = paquetSoinServiceOfferts)
      );
  }

  protected createFromForm(): IServiceOffertConvention {
    return {
      ...new ServiceOffertConvention(),
      id: this.editForm.get(['id'])!.value,
      convention: this.editForm.get(['convention'])!.value,
      paquetSoinServiceOffertId: this.editForm.get(['paquetSoinServiceOffertId'])!.value,
    };
  }
}

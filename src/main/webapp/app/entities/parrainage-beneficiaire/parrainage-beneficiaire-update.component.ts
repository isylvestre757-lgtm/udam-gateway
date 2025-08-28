import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IParrainageBeneficiaire } from './parrainage-beneficiaire.model';
import { ParrainageBeneficiaireService } from './parrainage-beneficiaire.service';
import { IParrainage } from '../parrainage/parrainage.model';
import { ParrainageService } from 'app/entities/parrainage';
import { IBeneficiaireSunu } from 'app/shared/model/beneficiaire-sunu.model';
//import { BeneficiaireSunuService } from;

@Component({
  selector: 'jhi-parrainage-beneficiaire-update',
  templateUrl: './parrainage-beneficiaire-update.component.html',
})
export class ParrainageBeneficiaireUpdateComponent implements OnInit {
  parrainageBeneficiaire?: IParrainageBeneficiaire;
  isSaving?: boolean;

  parrainages?: IParrainage[];

  beneficiairesunus?: IBeneficiaireSunu[];

  constructor(
    protected jhiAlertService: JhiAlertService,
    protected parrainageBeneficiaireService: ParrainageBeneficiaireService,
    protected parrainageService: ParrainageService,
    //protected beneficiaireSunuService: BeneficiaireSunuService,
    protected activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.isSaving = false;
    this.activatedRoute.data.subscribe(({ parrainageBeneficiaire }) => {
      this.parrainageBeneficiaire = parrainageBeneficiaire;
    });
    /* this.parrainageService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IParrainage[]>) => mayBeOk.ok),
                map((response: HttpResponse<IParrainage[]>) => response.body)
            )
            .subscribe((res: IParrainage[]) => (this.parrainages = res), (res: HttpErrorResponse) => this.onError(res.message)); */
    /*         this.beneficiaireSunuService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IBeneficiaireSunu[]>) => mayBeOk.ok),
                map((response: HttpResponse<IBeneficiaireSunu[]>) => response.body)
            )
            .subscribe((res: IBeneficiaireSunu[]) => (this.beneficiairesunus = res), (res: HttpErrorResponse) => this.onError(res.message)); */
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    if (this.parrainageBeneficiaire!.id !== undefined) {
      this.subscribeToSaveResponse(this.parrainageBeneficiaireService.update(this.parrainageBeneficiaire!));
    } else {
      this.subscribeToSaveResponse(this.parrainageBeneficiaireService.create(this.parrainageBeneficiaire!));
    }
  }
  trackParrainageById(index: number, item: IParrainage): any {
    return item.id;
  }

  trackBeneficiaireSunuById(index: number, item: IBeneficiaireSunu): any {
    return item.id;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IParrainageBeneficiaire>>): void {
    result.subscribe(
      (res: HttpResponse<IParrainageBeneficiaire>) => this.onSaveSuccess(),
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

  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null, undefined);
  }
}

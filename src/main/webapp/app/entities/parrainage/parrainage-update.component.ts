import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IParrainage } from './parrainage.model';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import * as moment from 'moment';
import { IParrain } from '../parrain/parrain.model';
import { ParrainService } from '../parrain/parrain.service';
import { ParrainageService } from './parrainage.service';
import { JhiAlertService } from 'ng-jhipster';
import { filter, map } from 'rxjs/operators';
import { IBeneficiaireSunu } from 'app/shared/model/beneficiaire-sunu.model';
import { BeneficiaireSunu } from 'app/shared/model/beneficiaire-sunu.model';
import { ConfirmationDialogService } from 'app/confirmation-dialog/confirmation-dialog.service';
import { AdhesionService } from '../adhesion/service/adhesion.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { IAdhesion } from 'app/shared/model/adhesion.model';

@Component({
  selector: 'jhi-parrainage-update',
  templateUrl: './parrainage-update.component.html',
})
export class ParrainageUpdateComponent implements OnInit {
  parrainage?: IParrainage;
  isSaving?: boolean;

  parrains?: IParrain[];
  dateParrainage?: string;

  beneficiaireSunus?: IBeneficiaireSunu[];

  id_user_connect?: number;
  id_structure_connect?: number;

  constructor(
    protected jhiAlertService: JhiAlertService,
    protected parrainageService: ParrainageService,
    protected parrainService: ParrainService,
    protected activatedRoute: ActivatedRoute,
    protected confirmationDialogService: ConfirmationDialogService,
    private stateStorageService: StateStorageService
  ) {}

  ngOnInit(): void {
    this.id_user_connect = this.stateStorageService.getUserInfos().id; //ID User connecté
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure du user connecté

    this.isSaving = false;
    this.activatedRoute.data.subscribe(({ parrainage }) => {
      this.parrainage = parrainage;
      this.dateParrainage = this.parrainage!.dateParrainage != null ? this.parrainage!.dateParrainage.format(DATE_TIME_FORMAT) : undefined;
    });
    /* this.parrainService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IParrain[]>) => mayBeOk.ok),
                map((response: HttpResponse<IParrain[]>) => response.body)
            )
            .subscribe((res: IParrain[]) => (this.parrains = res), (res: HttpErrorResponse) => this.onError(res.message));
 */
    this.beneficiaireSunus = [];

    for (let i = 0; i < this.parrainage!.nombreBeneficiaire!; i++) {
      this.beneficiaireSunus.push(new BeneficiaireSunu());
    }
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.parrainage!.beneficiaireSunus = this.beneficiaireSunus;
    let codeAssureRenseigne = true;
    for (const benef of this.beneficiaireSunus!) {
      if (benef.codeAssure === undefined) {
        this.jhiAlertService.error('Veuillez renseigner les champ code assuré.', null, undefined);
        codeAssureRenseigne = false;
        break;
      } else {
        /* this.parrainageService.findAdhesionByStructureAndCodeAssure(this.id_structure_connect!, benef.codeAssure).subscribe(
          (res: HttpResponse<IAdhesion>) => {
            let adhesion = res.body;
            if (adhesion === undefined || adhesion === null) {
              this.jhiAlertService.error('Code assuré ' + benef.codeAssure + ' non trouvé !', null, undefined);
              codeAssureRenseigne = false;
            }
          },
          (res: HttpErrorResponse) => {}
        ); */

        console.log('ok');
      }
    }

    if (codeAssureRenseigne) {
      console.log(' LISTE BENEFS ::::::::::::::::', this.beneficiaireSunus);
      this.parrainage!.dateParrainage = this.dateParrainage != null ? moment(this.dateParrainage, DATE_TIME_FORMAT) : undefined;

      this.confirmationDialogService
        .confirm('Confirmation validation parraingae..', 'Etes vous sur de bien vouloir valider ce parrainge ... ?')
        .then(confirmed => {
          if (confirmed) {
            if (this.parrainage!.id !== undefined) {
              this.subscribeToSaveResponse(this.parrainageService.validation(this.parrainage!));
              this.jhiAlertService.info('Validation parrainage réussie.', null, undefined);
            } else {
              // this.subscribeToSaveResponse(this.parrainageService.create(this.parrainage));
            }
          }
        })
        .catch(() => console.log('Vous avez fermé la boite de dialog en cliquant sur ESC ou en cliquant or de la boite !'));
    }
  }

  trackParrainById(index: number, item: IParrain): any {
    return item.id;
  }

  countNbrBeneficiaire(): any {
    //return new Array(this.parrainage!.nombreBeneficiaire);
    return 1;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IParrainage>>): void {
    result.subscribe(
      (res: HttpResponse<IParrainage>) => this.onSaveSuccess(),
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

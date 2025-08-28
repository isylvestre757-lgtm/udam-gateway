import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IParrainageBeneficiaire } from './parrainage-beneficiaire.model';
import { MutuelleService } from '../mutuelle/service/mutuelle.service';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { IMutuelle } from 'app/shared/model/mutuelle.model';
import { JhiAlertService } from 'ng-jhipster';
import { CotisationService } from '../cotisation/service/cotisation.service';
import { ICotisation } from 'app/shared/model/cotisation.model';
import * as moment from 'moment';

@Component({
  selector: 'jhi-parrainage-beneficiaire-detail',
  templateUrl: './parrainage-beneficiaire-detail.component.html',
})
export class ParrainageBeneficiaireDetailComponent implements OnInit {
  parrainageBeneficiaire?: IParrainageBeneficiaire;
  mutuelle?: IMutuelle;
  days?: number;
  constructor(
    protected activatedRoute: ActivatedRoute,
    protected mutuelleService: MutuelleService,
    protected jhiAlertService: JhiAlertService,
    protected cotisationService: CotisationService
  ) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ parrainageBeneficiaire }) => {
      this.parrainageBeneficiaire = parrainageBeneficiaire;
      console.log(parrainageBeneficiaire);

      this.mutuelleService.findByCodeStructure(this.parrainageBeneficiaire!.parrainage!.codeMutuelle!).subscribe(
        (res: HttpResponse<IMutuelle>) => {
          this.mutuelle = res.body!;
          console.log(' MUTUELLE ::::::::::::::::', res.body);

          const now = moment(new Date());

          this.cotisationService
            .findCotisationByCodeAssure({
              codeAssure: this.parrainageBeneficiaire!.beneficiaireSunu!.codeAssure,
              structureId: this.mutuelle.structure!.id,
            })
            .subscribe(
              r => {
                if (r.body !== undefined) {
                  console.log(' :::::::::::::: ', r.body);
                  const dateFinCotisation = moment(r.body!.dateFin);
                  this.days = dateFinCotisation.diff(now, 'days');

                  if (this.days >= 0) {
                    this.parrainageBeneficiaire!.beneficiaireSunu!.cotisationAJour = true;
                  } else {
                    this.parrainageBeneficiaire!.beneficiaireSunu!.cotisationAJour = false;
                  }
                } else {
                  this.parrainageBeneficiaire!.beneficiaireSunu!.cotisationAJour = false;
                }
              },
              (r: HttpErrorResponse) => {
                this.parrainageBeneficiaire!.beneficiaireSunu!.cotisationAJour = false;
                this.onError(r.message);
              }
            );
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    });
  }
  previousState(): void {
    window.history.back();
  }

  protected cotisationEstAjour(codeAssure2: string, structureId2: number): boolean {
    const dateNow = new Date();

    this.cotisationService
      .findCotisationByCodeAssure({
        codeAssure: codeAssure2,
        structureId: structureId2,
      })
      .subscribe(
        res => {
          console.log(' :::::::::::::: ', res.body);
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    return true;
  }
  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null, undefined);
  }
}

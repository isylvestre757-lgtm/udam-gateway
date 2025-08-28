import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaiementAchatService } from './paiement-achat.service';
import { RegistreAchatService } from 'app/entities/registre-achat';
import { IPaiementAchat } from './model/paiement-achat.model';
import { IRegistreAchat } from '../registre-achat/model/registre-achat.model';

@Component({
  selector: 'jhi-paiement-achat-update',
  templateUrl: './paiement-achat-update.component.html',
})
export class PaiementAchatUpdateComponent implements OnInit {
  paiementAchat!: IPaiementAchat;
  isSaving?: boolean;

  registreachats?: IRegistreAchat[];
  datePaiement?: string;

  constructor(
    protected paiementAchatService: PaiementAchatService,
    protected registreAchatService: RegistreAchatService,
    protected activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.isSaving = false;
    this.activatedRoute.data.subscribe(({ paiementAchat }) => {
      this.paiementAchat = paiementAchat;
      // this.datePaiement = this.paiementAchat.datePaiement != null ? this.paiementAchat.datePaiement.format(DATE_TIME_FORMAT) : null;
    });
    this.registreAchatService.query().subscribe(
      (res: HttpResponse<IRegistreAchat[]>) => {
        if (res.body) {
          this.registreachats = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    if (this.paiementAchat?.id) {
      this.subscribeToSaveResponse(this.paiementAchatService.update(this.paiementAchat));
    } else {
      this.subscribeToSaveResponse(this.paiementAchatService.create(this.paiementAchat));
    }
  }

  trackRegistreAchatById(index: number, item: IRegistreAchat): any {
    return item.id;
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IPaiementAchat>>): void {
    result
      .subscribe
      // (res: HttpResponse<IPaiementAchat>) => this.onSaveSuccess(),
      // (res: HttpErrorResponse) => this.onSaveError()
      ();
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.previousState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }

  protected onError(errorMessage: string): void {
    // this.jhiAlertService.error(errorMessage, null, null);
    console.log('errorMessage', errorMessage);
  }
}

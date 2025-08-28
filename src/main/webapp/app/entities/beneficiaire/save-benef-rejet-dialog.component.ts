import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { JhiParseLinks, JhiAlertService } from 'ng-jhipster';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { AccountService } from 'app/core/auth/account.service';
import { IBeneficiaire } from '../beneficiaireAjour/beneficiaire.model';
import { Beneficiaire } from './beneficiaire.model';
import { BeneficiaireService } from './service/beneficiaire.service';
import { IMotifRejetBenef } from 'app/shared/model/motif-rejet-benef.model';
import { MotifRejetBenefService } from '../motif-rejet-benef';

@Component({
  selector: 'jhi-save-benef-rejet-dialog',
  templateUrl: './save-benef-rejet-dialog.component.html',
})
export class SaveBenefRejetDialogComponent implements OnInit {
  @Output() clickevent = new EventEmitter<string>();
  @Output() motifRejet!: IMotifRejetBenef;
  @Output() commentaire: any;

  beneficiaire!: IBeneficiaire;
  currentAccount: any;
  error: any;
  success: any;
  motifrejetbenefs!: IMotifRejetBenef[];

  constructor(
    public activeModal: NgbActiveModal,
    protected beneficiaireService: BeneficiaireService,
    protected motifRejetBenefService: MotifRejetBenefService,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    // protected activatedRoute: ActivatedRoute,
    protected router: Router
  ) {}

  clearPopup(): void {
    this.clickevent.emit('annuler');
    this.activeModal.dismiss('cancel');
  }
  save(): void {
    this.clickevent.emit('valider');
    this.activeModal.dismiss('Succès');
  }

  ngOnInit(): void {
    //  console.log('############', this.factureIndividuelId);

    /*  this.accountService.identity().then(account => {
            this.currentAccount = account;
        });*/

    this.motifRejetBenefService
      .query()
      .pipe(
        filter((mayBeOk: HttpResponse<IMotifRejetBenef[]>) => mayBeOk.ok),
        map((response: HttpResponse<IMotifRejetBenef[]>) => response.body)
      )
      .subscribe(
        (res: IMotifRejetBenef[] | null) => {
          this.motifrejetbenefs = res!;
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
  }
  previousState(): void {
    window.history.back();
  }

  trackMotifRejetBenefById(index: number, item: IMotifRejetBenef): any {
    return item.id;
  }
  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null);
  }
}

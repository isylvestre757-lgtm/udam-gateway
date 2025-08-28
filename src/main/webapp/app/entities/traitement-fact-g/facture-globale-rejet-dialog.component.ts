import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { JhiParseLinks, JhiAlertService } from 'ng-jhipster';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { IMotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';
import { MotifRejetFactureService } from '../motif-rejet-facture/motif-rejet-facture.service';
import { TraitementFactGService } from './service/traitement-fact-g.service';
import { AccountService } from 'app/core/auth/account.service';

@Component({
  selector: 'jhi-facture-globale-rejet-dialog',
  templateUrl: './facture-globale-rejet-dialog.component.html',
})
export class FactureGlobaleRejetDialogComponent implements OnInit {
  @Output() clickevent = new EventEmitter<string>();
  @Output() motifRejet!: IMotifRejetFacture;
  @Output() commentaire: any;

  factureGlobale!: IFactureGlobale;
  currentAccount: any;
  error: any;
  success: any;
  motifrejetfactures!: IMotifRejetFacture[];

  constructor(
    public activeModal: NgbActiveModal,
    protected traitementFactureService: TraitementFactGService,
    protected motifRejetFactureService: MotifRejetFactureService,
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

    this.motifRejetFactureService
      .query()
      .pipe(
        filter((mayBeOk: HttpResponse<IMotifRejetFacture[]>) => mayBeOk.ok),
        map((response: HttpResponse<IMotifRejetFacture[]>) => response.body)
      )
      .subscribe(
        (res: IMotifRejetFacture[] | null) => {
          this.motifrejetfactures = res!;
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
  }
  previousState(): void {
    window.history.back();
  }

  trackMotifRejetFactureById(index: number, item: IMotifRejetFacture): any {
    return item.id;
  }
  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null);
  }
}

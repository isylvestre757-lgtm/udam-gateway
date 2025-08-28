import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';

import { ITraitementFacture } from 'app/shared/model/traitement-facture.model';
import { TraitementFactGService } from './service/traitement-fact-g.service';
import { AccountService } from 'app/core/auth/account.service';

@Component({
  selector: 'jhi-facture-individuel-traitement-dialog',
  templateUrl: './facture-individuel-traitement-dialog.component.html',
  styleUrls: ['./facture-globale.scss'],
})
export class FactureIndividuelTraitementDialogComponent {
  // factureIndividuelId: number;
  currentAccount: any;

  traitementFactures?: ITraitementFacture[];
  error: any;
  success: any;

  constructor(
    public activeModal: NgbActiveModal,
    protected traitementFactureService: TraitementFactGService,
    protected parseLinks: JhiParseLinks,
    protected jhiAlertService: JhiAlertService,
    protected accountService: AccountService,
    protected activatedRoute: ActivatedRoute,
    protected router: Router
  ) {}

  clearPopup(): void {
    this.activeModal.dismiss('cancel');
  }

  ngOnInit(): void {
    console.log('traitementFactures####', this.traitementFactures?.length);
  }

  protected onError(errorMessage: string): void {
    this.jhiAlertService.error(errorMessage, null);
  }
}

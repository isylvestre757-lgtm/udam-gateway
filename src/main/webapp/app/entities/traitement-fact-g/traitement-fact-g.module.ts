import { FactureGlobaleRejetDialogComponent } from './facture-globale-rejet-dialog.component';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { TraitementFactGComponent } from './list/traitement-fact-g.component';
import { TraitementFactGDetailComponent } from './detail/traitement-fact-g-detail.component';
import { TraitementFactGUpdateComponent } from './update/traitement-fact-g-update.component';
import { TraitementFactGDeleteDialogComponent } from './delete/traitement-fact-g-delete-dialog.component';
import { TraitementFactGRoutingModule } from './route/traitement-fact-g-routing.module';
import { FactureIndividuelleRejetDialogComponent } from './facture-individuelle-rejet-dialog.component';
import { FactureIndividuelTraitementDialogComponent } from './facture-individuel-traitement-dialog.component';
import { ConfirmationDialogService } from 'app/confirmation-dialog/confirmation-dialog.service';

@NgModule({
  imports: [SharedModule, TraitementFactGRoutingModule],
  declarations: [
    TraitementFactGComponent,
    TraitementFactGDetailComponent,
    TraitementFactGUpdateComponent,
    TraitementFactGDeleteDialogComponent,
    FactureGlobaleRejetDialogComponent,
    FactureIndividuelleRejetDialogComponent,
    FactureIndividuelTraitementDialogComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  entryComponents: [
    TraitementFactGDeleteDialogComponent,
    FactureGlobaleRejetDialogComponent,
    FactureIndividuelleRejetDialogComponent,
    FactureIndividuelTraitementDialogComponent,
  ],
  providers: [ConfirmationDialogService],
})
export class TraitementFactGModule {}

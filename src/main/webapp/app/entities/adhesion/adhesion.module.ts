import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { AdhesionComponent } from './list/adhesion.component';
import { AdhesionDetailComponent } from './detail/adhesion-detail.component';
import { AdhesionUpdateComponent } from './update/adhesion-update.component';
import { AdhesionDeleteDialogComponent } from './delete/adhesion-delete-dialog.component';
import { AdhesionRoutingModule } from './route/adhesion-routing.module';
import { TabsModule } from 'ngx-tabset';
import { PieceAdministrativeComponent } from 'app/entities/beneficiaire/popup/piece-administrative';
import { PaiementAvanceCotisationComponent } from './popup/paiement-avance-cotisation';
import { PaiementDroitAdhesionComponent } from './popup/paiement-droit-adhesion';
import { NotifierModule } from 'angular-notifier';
import { ButtonsModule, WavesModule } from 'ng-uikit-pro-standard';
import { AcompteComponent } from 'app/entities/adhesion/acompte.component';
import { DatePipe } from '@angular/common';
import { PaiementAvanceCotisationBenefComponent } from './popup/paiement-avance-cotisation-benef';
import { ImportAdherentComponent } from './popup/import-adherent';
import { ImportCECComponent } from './popup/import_cec';

@NgModule({
  imports: [SharedModule, AdhesionRoutingModule, TabsModule, NotifierModule, ButtonsModule, WavesModule],
  declarations: [
    AdhesionComponent,
    AdhesionDetailComponent,
    AdhesionUpdateComponent,
    AdhesionDeleteDialogComponent,
    PieceAdministrativeComponent,
    PaiementDroitAdhesionComponent,
    PaiementAvanceCotisationComponent,
    PaiementAvanceCotisationBenefComponent,
    AcompteComponent,
    ImportAdherentComponent,
    ImportCECComponent,
  ],
  entryComponents: [
    AdhesionDeleteDialogComponent,
    PieceAdministrativeComponent,
    PaiementDroitAdhesionComponent,
    PaiementAvanceCotisationComponent,
    PaiementAvanceCotisationBenefComponent,
    AcompteComponent,
  ],
  providers: [DatePipe],
})
export class AdhesionModule {}

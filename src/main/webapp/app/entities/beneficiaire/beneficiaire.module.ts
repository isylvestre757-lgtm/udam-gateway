import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { BeneficiaireComponent } from './list/beneficiaire.component';
import { BeneficiaireDetailComponent } from './detail/beneficiaire-detail.component';
import { BeneficiaireUpdateComponent } from './update/beneficiaire-update.component';
import { BeneficiaireDeleteDialogComponent } from './delete/beneficiaire-delete-dialog.component';
import { BeneficiaireRoutingModule } from './route/beneficiaire-routing.module';
import { StatistiqueImportationComponent } from 'app/entities/beneficiaire/popup/statistique-importation';
import { PieceAdministrativeComponent } from 'app/entities/adhesion/popup/piece-administrative';
import { ErrorMessageComponent } from 'app/entities/beneficiaire/popup/errorMessage.component';
import { BeneficiaireDetailCouponGarantiComponent } from 'app/entities/beneficiaire/detailCouponGaranti/beneficiaire-detail.component';
import { BeneficiaireDetailCarteBeneficiaireComponent } from 'app/entities/beneficiaire/detailCarteBeneficiaire/beneficiaire-detail.component';
import { BeneficiaireUpdateBenefComponent } from 'app/entities/beneficiaire/popup/beneficiaire-update.component';
import { BeneficiaireListComponent } from 'app/entities/beneficiaire/listBen/beneficiaireList.component';
import { DatePipe } from '@angular/common';
import { AdherentUpdateBenefComponent } from './popup/adherent-update.component';
import { HistoriqueDialogComponent } from 'app/entities/beneficiaire/historique/roles_page-dialog.component';
import { ConfirmationDialogComponent } from 'app/confirmation-dialog/confirmation-dialog.component';
import { ConfirmationDialogService } from 'app/confirmation-dialog/confirmation-dialog.service';
import { SaveBenefRejetDialogComponent } from './save-benef-rejet-dialog.component';
import { ListCarteBeneficiaireComponent } from 'app/entities/beneficiaire/listCarteBeneficiaire/beneficiaire-detail.component';
import { CartePdfComponent } from 'app/entities/beneficiaire/carte/CartePdfComponent';
import { CarteIndividuelleComponent } from 'app/entities/beneficiaire/carte/CarteIndividuelleComponent';
import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [SharedModule, BeneficiaireRoutingModule, FormsModule],
  declarations: [
    BeneficiaireComponent,
    BeneficiaireDetailComponent,
    BeneficiaireDetailCouponGarantiComponent,
    BeneficiaireDetailCarteBeneficiaireComponent,
    BeneficiaireUpdateBenefComponent,
    BeneficiaireUpdateComponent,
    AdherentUpdateBenefComponent,
    BeneficiaireDeleteDialogComponent,
    StatistiqueImportationComponent,
    PieceAdministrativeComponent,
    ErrorMessageComponent,
    SaveBenefRejetDialogComponent,
    BeneficiaireListComponent,
    HistoriqueDialogComponent,
    ListCarteBeneficiaireComponent,
    CartePdfComponent,
    CarteIndividuelleComponent,
  ],
  entryComponents: [BeneficiaireDeleteDialogComponent, ErrorMessageComponent, BeneficiaireUpdateBenefComponent],
  providers: [DatePipe, ConfirmationDialogService],
})
export class BeneficiaireModule {}

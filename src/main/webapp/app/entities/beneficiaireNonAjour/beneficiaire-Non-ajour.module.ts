import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { BeneficiaireNonAjourComponent } from './list/beneficiaire.component';
import { BeneficiaireDetailComponent } from './detail/beneficiaire-detail.component';
import { BeneficiaireDeleteDialogComponent } from './delete/beneficiaire-delete-dialog.component';
import { BeneficiaireRoutingModule } from './route/beneficiaire-routing.module';
import { BeneficiaireUpdateBenefComponent } from 'app/entities/beneficiaire/popup/beneficiaire-update.component';
import { DatePipe } from '@angular/common';

@NgModule({
  imports: [SharedModule, BeneficiaireRoutingModule],
  declarations: [BeneficiaireNonAjourComponent, BeneficiaireDetailComponent, BeneficiaireDeleteDialogComponent],
  entryComponents: [BeneficiaireDeleteDialogComponent, BeneficiaireUpdateBenefComponent],
  providers: [DatePipe],
})
export class BeneficiaireNonAjourModule {}

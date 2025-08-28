import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { TypeBeneficiairePaquetSoinComponent } from './list/type-beneficiaire-paquet-soin.component';
import { TypeBeneficiairePaquetSoinDetailComponent } from './detail/type-beneficiaire-paquet-soin-detail.component';
import { TypeBeneficiairePaquetSoinUpdateComponent } from './update/type-beneficiaire-paquet-soin-update.component';
import { TypeBeneficiairePaquetSoinDeleteDialogComponent } from './delete/type-beneficiaire-paquet-soin-delete-dialog.component';
import { TypeBeneficiairePaquetSoinRoutingModule } from './route/type-beneficiaire-paquet-soin-routing.module';

@NgModule({
  imports: [SharedModule, TypeBeneficiairePaquetSoinRoutingModule],
  declarations: [
    TypeBeneficiairePaquetSoinComponent,
    TypeBeneficiairePaquetSoinDetailComponent,
    TypeBeneficiairePaquetSoinUpdateComponent,
    TypeBeneficiairePaquetSoinDeleteDialogComponent,
  ],
  entryComponents: [TypeBeneficiairePaquetSoinDeleteDialogComponent],
})
export class TypeBeneficiairePaquetSoinModule {}

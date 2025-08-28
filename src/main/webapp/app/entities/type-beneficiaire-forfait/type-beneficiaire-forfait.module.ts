import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { TypeBeneficiaireForfaitComponent } from './list/type-beneficiaire-forfait.component';
import { TypeBeneficiaireForfaitDetailComponent } from './detail/type-beneficiaire-forfait-detail.component';
import { TypeBeneficiaireForfaitUpdateComponent } from './update/type-beneficiaire-forfait-update.component';
import { TypeBeneficiaireForfaitDeleteDialogComponent } from './delete/type-beneficiaire-forfait-delete-dialog.component';
import { TypeBeneficiaireForfaitRoutingModule } from './route/type-beneficiaire-forfait-routing.module';

@NgModule({
  imports: [SharedModule, TypeBeneficiaireForfaitRoutingModule],
  declarations: [
    TypeBeneficiaireForfaitComponent,
    TypeBeneficiaireForfaitDetailComponent,
    TypeBeneficiaireForfaitUpdateComponent,
    TypeBeneficiaireForfaitDeleteDialogComponent,
  ],
  entryComponents: [TypeBeneficiaireForfaitDeleteDialogComponent],
})
export class TypeBeneficiaireForfaitModule {}

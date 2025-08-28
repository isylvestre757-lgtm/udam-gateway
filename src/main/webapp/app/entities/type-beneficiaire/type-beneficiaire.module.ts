import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { TypeBeneficiaireComponent } from './list/type-beneficiaire.component';
import { TypeBeneficiaireDetailComponent } from './detail/type-beneficiaire-detail.component';
import { TypeBeneficiaireUpdateComponent } from './update/type-beneficiaire-update.component';
import { TypeBeneficiaireDeleteDialogComponent } from './delete/type-beneficiaire-delete-dialog.component';
import { TypeBeneficiaireRoutingModule } from './route/type-beneficiaire-routing.module';

@NgModule({
  imports: [SharedModule, TypeBeneficiaireRoutingModule],
  declarations: [
    TypeBeneficiaireComponent,
    TypeBeneficiaireDetailComponent,
    TypeBeneficiaireUpdateComponent,
    TypeBeneficiaireDeleteDialogComponent,
  ],
  entryComponents: [TypeBeneficiaireDeleteDialogComponent],
})
export class TypeBeneficiaireModule {}

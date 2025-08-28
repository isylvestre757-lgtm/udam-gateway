import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { TypeTraitementComponent } from './list/type-traitement.component';
import { TypeTraitementDetailComponent } from './detail/type-traitement-detail.component';
import { TypeTraitementUpdateComponent } from './update/type-traitement-update.component';
import { TypeTraitementDeleteDialogComponent } from './delete/type-traitement-delete-dialog.component';
import { TypeTraitementRoutingModule } from './route/type-traitement-routing.module';

@NgModule({
  imports: [SharedModule, TypeTraitementRoutingModule],
  declarations: [
    TypeTraitementComponent,
    TypeTraitementDetailComponent,
    TypeTraitementUpdateComponent,
    TypeTraitementDeleteDialogComponent,
  ],
  entryComponents: [TypeTraitementDeleteDialogComponent],
})
export class TypeTraitementModule {}

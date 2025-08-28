import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { TypeGroupeComponent } from './list/type-groupe.component';
import { TypeGroupeDetailComponent } from './detail/type-groupe-detail.component';
import { TypeGroupeUpdateComponent } from './update/type-groupe-update.component';
import { TypeGroupeDeleteDialogComponent } from './delete/type-groupe-delete-dialog.component';
import { TypeGroupeRoutingModule } from './route/type-groupe-routing.module';

@NgModule({
  imports: [SharedModule, TypeGroupeRoutingModule],
  declarations: [TypeGroupeComponent, TypeGroupeDetailComponent, TypeGroupeUpdateComponent, TypeGroupeDeleteDialogComponent],
  entryComponents: [TypeGroupeDeleteDialogComponent],
})
export class TypeGroupeModule {}

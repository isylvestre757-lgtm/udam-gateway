import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { MutuelleComponent } from './list/mutuelle.component';
import { MutuelleDetailComponent } from './detail/mutuelle-detail.component';
import { MutuelleUpdateComponent } from './update/mutuelle-update.component';
import { MutuelleDeleteDialogComponent } from './delete/mutuelle-delete-dialog.component';
import { MutuelleRoutingModule } from './route/mutuelle-routing.module';

@NgModule({
  imports: [SharedModule, MutuelleRoutingModule],
  declarations: [MutuelleComponent, MutuelleDetailComponent, MutuelleUpdateComponent, MutuelleDeleteDialogComponent],
  entryComponents: [MutuelleDeleteDialogComponent],
})
export class MutuelleModule {}

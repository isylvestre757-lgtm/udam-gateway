import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { TransfertComponent } from './list/transfert.component';
import { TransfertDetailComponent } from './detail/transfert-detail.component';
import { TransfertUpdateComponent } from './update/transfert-update.component';
import { TransfertDeleteDialogComponent } from './delete/transfert-delete-dialog.component';
import { TransfertRoutingModule } from './route/transfert-routing.module';

@NgModule({
  imports: [SharedModule, TransfertRoutingModule],
  declarations: [TransfertComponent, TransfertDetailComponent, TransfertUpdateComponent, TransfertDeleteDialogComponent],
  entryComponents: [TransfertDeleteDialogComponent],
})
export class TransfertModule {}

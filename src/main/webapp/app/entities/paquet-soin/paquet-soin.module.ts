import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { PaquetSoinComponent } from './list/paquet-soin.component';
import { PaquetSoinDetailComponent } from './detail/paquet-soin-detail.component';
import { PaquetSoinUpdateComponent } from './update/paquet-soin-update.component';
import { PaquetSoinDeleteDialogComponent } from './delete/paquet-soin-delete-dialog.component';
import { PaquetSoinRoutingModule } from './route/paquet-soin-routing.module';

@NgModule({
  imports: [SharedModule, PaquetSoinRoutingModule],
  declarations: [PaquetSoinComponent, PaquetSoinDetailComponent, PaquetSoinUpdateComponent, PaquetSoinDeleteDialogComponent],
  entryComponents: [PaquetSoinDeleteDialogComponent],
})
export class PaquetSoinModule {}

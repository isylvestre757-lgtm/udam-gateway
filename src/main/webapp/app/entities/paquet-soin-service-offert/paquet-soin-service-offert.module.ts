import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { PaquetSoinServiceOffertComponent } from './list/paquet-soin-service-offert.component';
import { PaquetSoinServiceOffertDetailComponent } from './detail/paquet-soin-service-offert-detail.component';
import { PaquetSoinServiceOffertUpdateComponent } from './update/paquet-soin-service-offert-update.component';
import { PaquetSoinServiceOffertDeleteDialogComponent } from './delete/paquet-soin-service-offert-delete-dialog.component';
import { PaquetSoinServiceOffertRoutingModule } from './route/paquet-soin-service-offert-routing.module';

@NgModule({
  imports: [SharedModule, PaquetSoinServiceOffertRoutingModule],
  declarations: [
    PaquetSoinServiceOffertComponent,
    PaquetSoinServiceOffertDetailComponent,
    PaquetSoinServiceOffertUpdateComponent,
    PaquetSoinServiceOffertDeleteDialogComponent,
  ],
  entryComponents: [PaquetSoinServiceOffertDeleteDialogComponent],
})
export class PaquetSoinServiceOffertModule {}

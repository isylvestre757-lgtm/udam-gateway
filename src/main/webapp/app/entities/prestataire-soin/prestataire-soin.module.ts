import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { PrestataireSoinComponent } from './list/prestataire-soin.component';
import { PrestataireSoinDetailComponent } from './detail/prestataire-soin-detail.component';
import { PrestataireSoinUpdateComponent } from './update/prestataire-soin-update.component';
import { PrestataireSoinDeleteDialogComponent } from './delete/prestataire-soin-delete-dialog.component';
import { PrestataireSoinRoutingModule } from './route/prestataire-soin-routing.module';

@NgModule({
  imports: [SharedModule, PrestataireSoinRoutingModule],
  declarations: [
    PrestataireSoinComponent,
    PrestataireSoinDetailComponent,
    PrestataireSoinUpdateComponent,
    PrestataireSoinDeleteDialogComponent,
  ],
  entryComponents: [PrestataireSoinDeleteDialogComponent],
})
export class PrestataireSoinModule {}

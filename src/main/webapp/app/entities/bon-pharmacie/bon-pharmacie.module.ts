import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { BonPharmacieComponent } from './list/bon-pharmacie.component';
import { BonPharmacieDetailComponent } from './detail/bon-pharmacie-detail.component';
import { BonPharmacieUpdateComponent } from './update/bon-pharmacie-update.component';
import { BonPharmacieDeleteDialogComponent } from './delete/bon-pharmacie-delete-dialog.component';
import { BonPharmacieRoutingModule } from './route/bon-pharmacie-routing.module';

@NgModule({
  imports: [SharedModule, BonPharmacieRoutingModule],
  declarations: [BonPharmacieComponent, BonPharmacieDetailComponent, BonPharmacieUpdateComponent, BonPharmacieDeleteDialogComponent],
  entryComponents: [BonPharmacieDeleteDialogComponent],
})
export class BonPharmacieModule {}

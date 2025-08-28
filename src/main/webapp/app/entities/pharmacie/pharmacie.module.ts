import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { PharmacieComponent } from './list/pharmacie.component';
import { PharmacieDetailComponent } from './detail/pharmacie-detail.component';
import { PharmacieUpdateComponent } from './update/pharmacie-update.component';
import { PharmacieDeleteDialogComponent } from './delete/pharmacie-delete-dialog.component';
import { PharmacieRoutingModule } from './route/pharmacie-routing.module';

@NgModule({
  imports: [SharedModule, PharmacieRoutingModule],
  declarations: [PharmacieComponent, PharmacieDetailComponent, PharmacieUpdateComponent, PharmacieDeleteDialogComponent],
  entryComponents: [PharmacieDeleteDialogComponent],
})
export class PharmacieModule {}

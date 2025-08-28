import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { MedicamentEligibleComponent } from './list/medicament-eligible.component';
import { MedicamentEligibleDetailComponent } from './detail/medicament-eligible-detail.component';
import { MedicamentEligibleUpdateComponent } from './update/medicament-eligible-update.component';
import { MedicamentEligibleDeleteDialogComponent } from './delete/medicament-eligible-delete-dialog.component';
import { MedicamentEligibleRoutingModule } from './route/medicament-eligible-routing.module';

@NgModule({
  imports: [SharedModule, MedicamentEligibleRoutingModule],
  declarations: [
    MedicamentEligibleComponent,
    MedicamentEligibleDetailComponent,
    MedicamentEligibleUpdateComponent,
    MedicamentEligibleDeleteDialogComponent,
  ],
  entryComponents: [MedicamentEligibleDeleteDialogComponent],
})
export class MedicamentEligibleModule {}

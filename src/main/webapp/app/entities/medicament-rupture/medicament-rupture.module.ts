import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { MedicamentListRuptureComponent } from './list-medicament-rupts/medicament-list-rupts.component';
import { MedicamentRuptureComponent } from './list/medicament-rupture.component';
import { MedicamentRuptureRoutingModule } from './route/medicament-rupture-routing.module';

@NgModule({
  imports: [SharedModule, MedicamentRuptureRoutingModule],
  declarations: [MedicamentRuptureComponent, MedicamentListRuptureComponent],
  entryComponents: [],
})
export class MedicamentRuptureModule {}

import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';

import { ExclusionMedicamentListExclusComponent } from './list-medicament-exclus/exclusion-medicament-list-exclus.component';
import { ExclusionMedicamentComponent } from './list/exclusion-medicament.component';
import { ExclusionMedicamentRoutingModule } from './route/exclusion-medicament-routing.module';

@NgModule({
  imports: [SharedModule, ExclusionMedicamentRoutingModule],
  declarations: [ExclusionMedicamentComponent, ExclusionMedicamentListExclusComponent],
  entryComponents: [],
})
export class ExclusionMedicamentModule {}

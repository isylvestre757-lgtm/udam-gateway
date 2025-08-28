import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { ExclusionPrestationListExclusComponent } from './list-prestation-exclus/exclusion-prestation-list-exclus.component';
import { ExclusionPrestationComponent } from './list/exclusion-prestation.component';
import { ExclusionPrestationRoutingModule } from './route/exclusion-prestation-routing.module';

@NgModule({
  imports: [SharedModule, ExclusionPrestationRoutingModule],
  declarations: [ExclusionPrestationComponent, ExclusionPrestationListExclusComponent],
  entryComponents: [],
})
export class ExclusionPrestationModule {}

import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { ExclusionServiceListExclusComponent } from './list-service-exclus/exclusion-service-list-exclus.component';
import { ExclusionServiceComponent } from './list/exclusion-service.component';
import { ExclusionServiceRoutingModule } from './route/exclusion-service-routing.module';

@NgModule({
  imports: [SharedModule, ExclusionServiceRoutingModule],
  declarations: [ExclusionServiceComponent, ExclusionServiceListExclusComponent],
  entryComponents: [],
})
export class ExclusionServiceModule {}

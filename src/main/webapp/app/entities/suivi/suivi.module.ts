import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { SuiviComponent } from './list/suivi.component';
import { SuiviRoutingModule } from './route/suivi-routing.module';

@NgModule({
  imports: [SharedModule, SuiviRoutingModule],
  declarations: [SuiviComponent],
  entryComponents: [],
})
export class SuiviModule {}

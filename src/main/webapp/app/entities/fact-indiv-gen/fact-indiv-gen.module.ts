import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { FactIndivGenComponent } from './list/fact-indiv-gen.component';
import { FactIndivGenDetailComponent } from './detail/fact-indiv-gen-detail.component';
import { FactIndivGenRoutingModule } from './route/fact-indiv-gen-routing.module';

@NgModule({
  imports: [SharedModule, FactIndivGenRoutingModule],
  declarations: [FactIndivGenComponent, FactIndivGenDetailComponent],
})
export class FactIndivGenModule {}

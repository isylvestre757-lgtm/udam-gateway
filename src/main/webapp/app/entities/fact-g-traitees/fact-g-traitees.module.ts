import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { FactGTraiteesComponent } from './list/fact-g-traitees.component';
import { FactGTraiteesDetailComponent } from './detail/fact-g-traitees-detail.component';
import { FactGTraiteesUpdateComponent } from './update/fact-g-traitees-update.component';
import { FactGTraiteesDeleteDialogComponent } from './delete/fact-g-traitees-delete-dialog.component';
import { FactGTraiteesRoutingModule } from './route/fact-g-traitees-routing.module';

@NgModule({
  imports: [SharedModule, FactGTraiteesRoutingModule],
  declarations: [FactGTraiteesComponent, FactGTraiteesDetailComponent, FactGTraiteesUpdateComponent, FactGTraiteesDeleteDialogComponent],
  entryComponents: [FactGTraiteesDeleteDialogComponent],
})
export class FactGTraiteesModule {}

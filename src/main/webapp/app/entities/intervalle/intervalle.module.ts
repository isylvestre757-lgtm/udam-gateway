import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { IntervalleComponent } from './list/intervalle.component';
import { IntervalleDetailComponent } from './detail/intervalle-detail.component';
import { IntervalleUpdateComponent } from './update/intervalle-update.component';
import { IntervalleDeleteDialogComponent } from './delete/intervalle-delete-dialog.component';
import { IntervalleRoutingModule } from './route/intervalle-routing.module';

@NgModule({
  imports: [SharedModule, IntervalleRoutingModule],
  declarations: [IntervalleComponent, IntervalleDetailComponent, IntervalleUpdateComponent, IntervalleDeleteDialogComponent],
  entryComponents: [IntervalleDeleteDialogComponent],
})
export class IntervalleModule {}

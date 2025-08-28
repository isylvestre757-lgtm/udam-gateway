import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { ReceptionFactGComponent } from './list/reception-fact-g.component';
import { ReceptionFactGDetailComponent } from './detail/reception-fact-g-detail.component';
import { ReceptionFactGUpdateComponent } from './update/reception-fact-g-update.component';
import { ReceptionFactGDeleteDialogComponent } from './delete/reception-fact-g-delete-dialog.component';
import { ReceptionFactGRoutingModule } from './route/reception-fact-g-routing.module';
import { DetailFactureIndividuelComponent } from './popup/detail-facture-individuel';

@NgModule({
  imports: [SharedModule, ReceptionFactGRoutingModule],
  declarations: [
    ReceptionFactGComponent,
    ReceptionFactGDetailComponent,
    ReceptionFactGUpdateComponent,
    ReceptionFactGDeleteDialogComponent,
    DetailFactureIndividuelComponent,
  ],
  entryComponents: [ReceptionFactGDeleteDialogComponent],
})
export class ReceptionFactGModule {}

import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { HistoriquebenefquitteComponent } from './list/historiquebenefquitte.component';
import { HistoriquebenefquitteDetailComponent } from './detail/historiquebenefquitte-detail.component';
import { HistoriquebenefquitteUpdateComponent } from './update/historiquebenefquitte-update.component';
import { HistoriquebenefquitteDeleteDialogComponent } from './delete/historiquebenefquitte-delete-dialog.component';
import { HistoriquebenefquitteRoutingModule } from './route/historiquebenefquitte-routing.module';

@NgModule({
  imports: [SharedModule, HistoriquebenefquitteRoutingModule],
  declarations: [
    HistoriquebenefquitteComponent,
    HistoriquebenefquitteDetailComponent,
    HistoriquebenefquitteUpdateComponent,
    HistoriquebenefquitteDeleteDialogComponent,
  ],
  entryComponents: [HistoriquebenefquitteDeleteDialogComponent],
})
export class HistoriquebenefquitteModule {}

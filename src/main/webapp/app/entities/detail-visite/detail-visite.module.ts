import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { DetailVisiteComponent } from './list/detail-visite.component';
import { DetailVisiteDetailComponent } from './detail/detail-visite-detail.component';
import { DetailVisiteUpdateComponent } from './update/detail-visite-update.component';
import { DetailVisiteDeleteDialogComponent } from './delete/detail-visite-delete-dialog.component';
import { DetailVisiteRoutingModule } from './route/detail-visite-routing.module';

@NgModule({
  imports: [SharedModule, DetailVisiteRoutingModule],
  declarations: [DetailVisiteComponent, DetailVisiteDetailComponent, DetailVisiteUpdateComponent, DetailVisiteDeleteDialogComponent],
  entryComponents: [DetailVisiteDeleteDialogComponent],
})
export class DetailVisiteModule {}

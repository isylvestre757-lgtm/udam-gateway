import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { DetailConventionComponent } from './list/detail-convention.component';
import { DetailConventionDetailComponent } from './detail/detail-convention-detail.component';
import { DetailConventionUpdateComponent } from './update/detail-convention-update.component';
import { DetailConventionDeleteDialogComponent } from './delete/detail-convention-delete-dialog.component';
import { DetailConventionRoutingModule } from './route/detail-convention-routing.module';

@NgModule({
  imports: [SharedModule, DetailConventionRoutingModule],
  declarations: [
    DetailConventionComponent,
    DetailConventionDetailComponent,
    DetailConventionUpdateComponent,
    DetailConventionDeleteDialogComponent,
  ],
  entryComponents: [DetailConventionDeleteDialogComponent],
})
export class DetailConventionModule {}

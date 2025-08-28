import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { ServiceOffertConventionComponent } from './list/service-offert-convention.component';
import { ServiceOffertConventionDetailComponent } from './detail/service-offert-convention-detail.component';
import { ServiceOffertConventionUpdateComponent } from './update/service-offert-convention-update.component';
import { ServiceOffertConventionDeleteDialogComponent } from './delete/service-offert-convention-delete-dialog.component';
import { ServiceOffertConventionRoutingModule } from './route/service-offert-convention-routing.module';

@NgModule({
  imports: [SharedModule, ServiceOffertConventionRoutingModule],
  declarations: [
    ServiceOffertConventionComponent,
    ServiceOffertConventionDetailComponent,
    ServiceOffertConventionUpdateComponent,
    ServiceOffertConventionDeleteDialogComponent,
  ],
  entryComponents: [ServiceOffertConventionDeleteDialogComponent],
})
export class ServiceOffertConventionModule {}

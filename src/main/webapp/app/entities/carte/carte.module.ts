import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { CarteComponent } from './list/carte.component';
import { CarteDetailComponent } from './detail/carte-detail.component';
import { CarteUpdateComponent } from './update/carte-update.component';
import { CarteDeleteDialogComponent } from './delete/carte-delete-dialog.component';
import { CarteRoutingModule } from './route/carte-routing.module';

@NgModule({
  imports: [SharedModule, CarteRoutingModule],
  declarations: [CarteComponent, CarteDetailComponent, CarteUpdateComponent, CarteDeleteDialogComponent],
  entryComponents: [CarteDeleteDialogComponent],
})
export class CarteModule {}

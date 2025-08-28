import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import {
  ParrainComponent,
  ParrainDetailComponent,
  ParrainUpdateComponent,
  ParrainDeletePopupComponent,
  ParrainDeleteDialogComponent,
  parrainRoute,
  parrainPopupRoute,
  ParrainRoutingModule,
} from './';
import { AppModule } from 'app/app.module';
import { SharedModule } from 'app/shared/shared.module';

const ENTITY_STATES = [...parrainRoute, ...parrainPopupRoute];

@NgModule({
  imports: [SharedModule, ParrainRoutingModule],
  declarations: [
    ParrainComponent,
    ParrainDetailComponent,
    ParrainUpdateComponent,
    ParrainDeleteDialogComponent,
    ParrainDeletePopupComponent,
  ],
  entryComponents: [ParrainComponent, ParrainUpdateComponent, ParrainDeleteDialogComponent, ParrainDeletePopupComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ParrainModule {}

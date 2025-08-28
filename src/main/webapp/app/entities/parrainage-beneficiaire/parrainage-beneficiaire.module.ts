import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import {
  ParrainageBeneficiaireComponent,
  ParrainageBeneficiaireDetailComponent,
  ParrainageBeneficiaireUpdateComponent,
  ParrainageBeneficiaireDeletePopupComponent,
  ParrainageBeneficiaireDeleteDialogComponent,
  parrainageBeneficiaireRoute,
  parrainageBeneficiairePopupRoute,
  ParrainBeneficiaireRoutingModule,
} from './';
import { AppModule } from 'app/app.module';
import { SharedModule } from 'app/shared/shared.module';

const ENTITY_STATES = [...parrainageBeneficiaireRoute, ...parrainageBeneficiairePopupRoute];

@NgModule({
  imports: [SharedModule, ParrainBeneficiaireRoutingModule],
  declarations: [
    ParrainageBeneficiaireComponent,
    ParrainageBeneficiaireDetailComponent,
    ParrainageBeneficiaireUpdateComponent,
    ParrainageBeneficiaireDeleteDialogComponent,
    ParrainageBeneficiaireDeletePopupComponent,
  ],
  entryComponents: [
    ParrainageBeneficiaireComponent,
    ParrainageBeneficiaireUpdateComponent,
    ParrainageBeneficiaireDeleteDialogComponent,
    ParrainageBeneficiaireDeletePopupComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class BeneficiaireModule {}

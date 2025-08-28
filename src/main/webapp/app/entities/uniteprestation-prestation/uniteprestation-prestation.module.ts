import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
  UniteprestationPrestationDetailComponent,
  UniteprestationPrestationUpdateComponent,
  UniteprestationPrestationDeletePopupComponent,
  UniteprestationPrestationDeleteDialogComponent,
  uniteprestationPrestationRoute,
  uniteprestationPrestationPopupRoute,
} from '.';
import { UniteprestationPrestationComponent } from './uniteprestation-prestation.component';

const ENTITY_STATES = [...uniteprestationPrestationRoute, ...uniteprestationPrestationPopupRoute];

@NgModule({
  imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
  declarations: [
    UniteprestationPrestationComponent,
    UniteprestationPrestationDetailComponent,
    UniteprestationPrestationUpdateComponent,
    UniteprestationPrestationDeleteDialogComponent,
    UniteprestationPrestationDeletePopupComponent,
  ],
  entryComponents: [
    UniteprestationPrestationComponent,
    UniteprestationPrestationUpdateComponent,
    UniteprestationPrestationDeleteDialogComponent,
    UniteprestationPrestationDeletePopupComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AdmingatewayUniteprestationPrestationModule {}

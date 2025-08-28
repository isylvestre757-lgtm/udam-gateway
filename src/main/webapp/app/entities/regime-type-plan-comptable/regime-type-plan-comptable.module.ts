import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'app/shared/shared.module';

import {
  RegimeTypePlanComptableComponent,
  RegimeTypePlanComptableDetailComponent,
  RegimeTypePlanComptableUpdateComponent,
  RegimeTypePlanComptableDeleteDialogComponent,
  RegimeTypePlanComptableDialogComponent,
  regimeTypePlanComptableRoute,
} from './';

const ENTITY_STATES = [...regimeTypePlanComptableRoute];

@NgModule({
  imports: [SharedModule, RouterModule.forChild(ENTITY_STATES)],
  declarations: [
    RegimeTypePlanComptableComponent,
    RegimeTypePlanComptableDetailComponent,
    RegimeTypePlanComptableUpdateComponent,
    RegimeTypePlanComptableDeleteDialogComponent,
    RegimeTypePlanComptableDialogComponent,
  ],
  entryComponents: [
    RegimeTypePlanComptableComponent,
    RegimeTypePlanComptableUpdateComponent,
    RegimeTypePlanComptableDeleteDialogComponent,
    RegimeTypePlanComptableDialogComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class RegimeTypePlanComptableModule {}

import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'app/shared/shared.module';

import {
  TypePlanComptableComponent,
  StructureTypePlanComptableComponent,
  CompteUpdateAssureurComponent,
  CompteAddAssureurComponent,
  TypePlanComptableDetailComponent,
  TypePlanComptableUpdateComponent,
  TypePlanComptableDeletePopupComponent,
  TypePlanComptableDeleteDialogComponent,
  CompteStructureTypePlanComptableComponent,
  CompteAssureurDeleteDialogComponent,
  typePlanComptableRoute,
  typePlanComptablePopupRoute,
} from './';

const ENTITY_STATES = [...typePlanComptableRoute, ...typePlanComptablePopupRoute];

@NgModule({
  imports: [SharedModule, RouterModule.forChild(ENTITY_STATES)],
  declarations: [
    TypePlanComptableComponent,
    StructureTypePlanComptableComponent,
    CompteUpdateAssureurComponent,
    CompteAddAssureurComponent,
    TypePlanComptableDetailComponent,
    TypePlanComptableUpdateComponent,
    TypePlanComptableDeleteDialogComponent,
    TypePlanComptableDeletePopupComponent,
    CompteAssureurDeleteDialogComponent,
    CompteStructureTypePlanComptableComponent,
  ],
  entryComponents: [
    CompteStructureTypePlanComptableComponent,
    CompteUpdateAssureurComponent,
    CompteAddAssureurComponent,
    TypePlanComptableComponent,
    StructureTypePlanComptableComponent,
    TypePlanComptableUpdateComponent,
    TypePlanComptableDeleteDialogComponent,
    TypePlanComptableDeletePopupComponent,
    CompteAssureurDeleteDialogComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class TypePlanComptableModule {}

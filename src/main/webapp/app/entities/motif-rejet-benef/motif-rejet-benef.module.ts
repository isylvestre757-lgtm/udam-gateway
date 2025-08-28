import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { motifRejetBenefRoute, motifRejetBenefPopupRoute } from '.';

const ENTITY_STATES = [...motifRejetBenefRoute, ...motifRejetBenefPopupRoute];

@NgModule({
  //  imports: [SharedModule, motifRejetBenefRoute],
  declarations: [],
  entryComponents: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class GestamgatewayMotifRejetBenefModule {}

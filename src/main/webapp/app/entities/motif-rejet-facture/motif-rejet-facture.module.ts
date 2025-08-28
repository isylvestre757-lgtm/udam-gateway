import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import {
  MotifRejetFactureComponent,
  MotifRejetFactureDetailComponent,
  MotifRejetFactureUpdateComponent,
  MotifRejetFactureDeletePopupComponent,
  MotifRejetFactureDeleteDialogComponent,
  motifRejetFactureRoute,
  motifRejetFacturePopupRoute,
} from './';

const ENTITY_STATES = [...motifRejetFactureRoute, ...motifRejetFacturePopupRoute];

@NgModule({
  //  imports: [SharedModule, motifRejetFactureRoute],
  declarations: [
    MotifRejetFactureComponent,
    MotifRejetFactureDetailComponent,
    MotifRejetFactureUpdateComponent,
    MotifRejetFactureDeleteDialogComponent,
    MotifRejetFactureDeletePopupComponent,
  ],
  entryComponents: [
    MotifRejetFactureComponent,
    MotifRejetFactureUpdateComponent,
    MotifRejetFactureDeleteDialogComponent,
    MotifRejetFactureDeletePopupComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class GestamgatewayMotifRejetFactureModule {}

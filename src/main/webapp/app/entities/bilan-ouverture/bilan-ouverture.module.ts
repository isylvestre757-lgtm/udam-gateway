import { DatePipe } from '@angular/common';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'app/shared/shared.module';
import {
  BilanOuvertureComponent,
  BilanOuvertureDetailComponent,
  BilanOuvertureUpdateComponent,
  BilanOuvertureDeletePopupComponent,
  BilanOuvertureDeleteDialogComponent,
  bilanOuvertureRoute,
  bilanOuverturePopupRoute,
} from './';

const ENTITY_STATES = [...bilanOuvertureRoute, ...bilanOuverturePopupRoute];

@NgModule({
  imports: [SharedModule, RouterModule.forChild(ENTITY_STATES)],
  providers: [DatePipe],
  declarations: [
    BilanOuvertureComponent,
    BilanOuvertureDetailComponent,
    BilanOuvertureUpdateComponent,
    BilanOuvertureDeleteDialogComponent,
    BilanOuvertureDeletePopupComponent,
  ],
  entryComponents: [
    BilanOuvertureComponent,
    BilanOuvertureUpdateComponent,
    BilanOuvertureDeleteDialogComponent,
    BilanOuvertureDeletePopupComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class BilanOuvertureModule {}

import { DatePipe } from '@angular/common';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'app/shared/shared.module';
import {
  PaiementAchatComponent,
  PaiementAchatDetailComponent,
  PaiementAchatUpdateComponent,
  PaiementAchatDeletePopupComponent,
  PaiementAchatDeleteDialogComponent,
  PaiementAchatNewComponent,
  paiementAchatRoute,
  paiementAchatPopupRoute,
} from './';

const ENTITY_STATES = [...paiementAchatRoute, ...paiementAchatPopupRoute];

@NgModule({
  imports: [SharedModule, RouterModule.forChild(ENTITY_STATES)],
  providers: [DatePipe],
  declarations: [
    PaiementAchatComponent,
    PaiementAchatDetailComponent,
    PaiementAchatUpdateComponent,
    PaiementAchatDeleteDialogComponent,
    PaiementAchatDeletePopupComponent,
    PaiementAchatNewComponent,
  ],
  entryComponents: [
    PaiementAchatComponent,
    PaiementAchatUpdateComponent,
    PaiementAchatDeleteDialogComponent,
    PaiementAchatDeletePopupComponent,
    PaiementAchatNewComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class PaiementAchatModule {}

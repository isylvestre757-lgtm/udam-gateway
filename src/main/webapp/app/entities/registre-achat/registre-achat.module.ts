import { DatePipe } from '@angular/common';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'app/shared/shared.module';
import {
  RegistreAchatComponent,
  RegistreAchatDetailComponent,
  RegistreAchatUpdateComponent,
  RegistreAchatDeletePopupComponent,
  RegistreAchatDeleteDialogComponent,
  PaiementRegistreAchatViaOperationComponent,
  registreAchatRoute,
  registreAchatPopupRoute,
} from './';

const ENTITY_STATES = [...registreAchatRoute, ...registreAchatPopupRoute];

@NgModule({
  imports: [SharedModule, RouterModule.forChild(ENTITY_STATES)],
  providers: [DatePipe],
  declarations: [
    RegistreAchatComponent,
    RegistreAchatDetailComponent,
    RegistreAchatUpdateComponent,
    RegistreAchatDeleteDialogComponent,
    RegistreAchatDeletePopupComponent,
    PaiementRegistreAchatViaOperationComponent,
  ],
  entryComponents: [
    RegistreAchatComponent,
    RegistreAchatUpdateComponent,
    RegistreAchatDeleteDialogComponent,
    RegistreAchatDeletePopupComponent,
    PaiementRegistreAchatViaOperationComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class RegistreAchatModule {}

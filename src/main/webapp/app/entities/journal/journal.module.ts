import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'app/shared/shared.module';

import {
  JournalComponent,
  JournalDetailComponent,
  JournalUpdateComponent,
  // JournalDeleteDialogComponent,
  JournalDeleteDialogComponent,
  journalRoute,
  // journalPopupRoute,
} from './';

const ENTITY_STATES = [...journalRoute];

@NgModule({
  imports: [SharedModule, RouterModule.forChild(ENTITY_STATES)],
  declarations: [JournalComponent, JournalDetailComponent, JournalUpdateComponent, JournalDeleteDialogComponent],
  entryComponents: [JournalComponent, JournalUpdateComponent, JournalDeleteDialogComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class JournalModule {}

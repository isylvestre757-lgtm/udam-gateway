import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'app/shared/shared.module';
import {
  NatureOperationComponent,
  NatureOperationDetailComponent,
  NatureOperationUpdateComponent,
  NatureOperationDeleteDialogComponent,
  natureOperationRoute,
} from './';

const ENTITY_STATES = [...natureOperationRoute];

@NgModule({
  imports: [SharedModule, RouterModule.forChild(ENTITY_STATES)],
  declarations: [
    NatureOperationComponent,
    NatureOperationDetailComponent,
    NatureOperationUpdateComponent,
    NatureOperationDeleteDialogComponent,
  ],
  entryComponents: [NatureOperationComponent, NatureOperationUpdateComponent, NatureOperationDeleteDialogComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class NatureOperationModule {}

import { DatePipe } from '@angular/common';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'app/shared/shared.module';
import {
  ExerciceComponent,
  ExerciceDetailComponent,
  ExerciceUpdateComponent,
  ExerciceDeletePopupComponent,
  ExerciceDeleteDialogComponent,
  exerciceRoute,
  exercicePopupRoute,
} from './';

const ENTITY_STATES = [...exerciceRoute, ...exercicePopupRoute];

@NgModule({
  imports: [SharedModule, RouterModule.forChild(ENTITY_STATES)],
  providers: [DatePipe],
  declarations: [
    ExerciceComponent,
    ExerciceDetailComponent,
    ExerciceUpdateComponent,
    ExerciceDeleteDialogComponent,
    ExerciceDeletePopupComponent,
  ],
  entryComponents: [ExerciceComponent, ExerciceUpdateComponent, ExerciceDeleteDialogComponent, ExerciceDeletePopupComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ExerciceModule {}

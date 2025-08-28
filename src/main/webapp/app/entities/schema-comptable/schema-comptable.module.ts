import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'app/shared/shared.module';
import {
  SchemaComptableComponent,
  SchemaComptableDetailComponent,
  SchemaComptableUpdateComponent,
  SchemaComptableDeleteDialogComponent,
  schemaComptableRoute,
} from './';

const ENTITY_STATES = [...schemaComptableRoute];

@NgModule({
  imports: [SharedModule, RouterModule.forChild(ENTITY_STATES)],
  declarations: [
    SchemaComptableComponent,
    SchemaComptableDetailComponent,
    SchemaComptableUpdateComponent,
    SchemaComptableDeleteDialogComponent,
  ],
  entryComponents: [SchemaComptableComponent, SchemaComptableUpdateComponent, SchemaComptableDeleteDialogComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SchemaComptableModule {}

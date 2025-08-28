import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'app/shared/shared.module';
import { CaisseComponent, CaisseDetailComponent, CaisseUpdateComponent, CaisseDeleteDialogComponent, caisseRoute } from './';

const ENTITY_STATES = [...caisseRoute];

@NgModule({
  imports: [SharedModule, RouterModule.forChild(ENTITY_STATES)],
  declarations: [CaisseComponent, CaisseDetailComponent, CaisseUpdateComponent, CaisseDeleteDialogComponent],
  entryComponents: [CaisseComponent, CaisseUpdateComponent, CaisseDeleteDialogComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CaisseModule {}

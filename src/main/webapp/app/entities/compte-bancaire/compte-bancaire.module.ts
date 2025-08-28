import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'app/shared/shared.module';
import { CompteBancaireComponent, CompteBancaireDetailComponent, CompteBancaireUpdateComponent, compteBancaireRoute } from './';
import { CompteBancaireDeleteDialogComponent } from './compte-bancaire-delete-dialog.component';

const ENTITY_STATES = [...compteBancaireRoute];

@NgModule({
  imports: [SharedModule, RouterModule.forChild(ENTITY_STATES)],
  declarations: [
    CompteBancaireComponent,
    CompteBancaireDetailComponent,
    CompteBancaireUpdateComponent,
    CompteBancaireDeleteDialogComponent,
  ],
  entryComponents: [CompteBancaireComponent, CompteBancaireUpdateComponent, CompteBancaireDeleteDialogComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CompteBancaireModule {}

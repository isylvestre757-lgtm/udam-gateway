import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { TraitementOrdonnanceComponent } from './list/traitement-ordonnance.component';
import { TraitementOrdonnanceDetailComponent } from './detail/traitement-ordonnance-detail.component';
import { TraitementOrdonnanceUpdateComponent } from './update/traitement-ordonnance-update.component';
import { TraitementOrdonnanceDeleteDialogComponent } from './delete/traitement-ordonnance-delete-dialog.component';
import { TraitementOrdonnanceRoutingModule } from './route/traitement-ordonnance-routing.module';

@NgModule({
  imports: [SharedModule, TraitementOrdonnanceRoutingModule],
  declarations: [
    TraitementOrdonnanceComponent,
    TraitementOrdonnanceDetailComponent,
    TraitementOrdonnanceUpdateComponent,
    TraitementOrdonnanceDeleteDialogComponent,
  ],
  entryComponents: [TraitementOrdonnanceDeleteDialogComponent],
})
export class TraitementOrdonnanceModule {}

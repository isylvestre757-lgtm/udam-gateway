import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { TarificationForfaitaireComponent } from './list/tarification-forfaitaire.component';
import { TarificationForfaitaireDetailComponent } from './detail/tarification-forfaitaire-detail.component';
import { TarificationForfaitaireUpdateComponent } from './update/tarification-forfaitaire-update.component';
import { TarificationForfaitaireDeleteDialogComponent } from './delete/tarification-forfaitaire-delete-dialog.component';
import { TarificationForfaitaireRoutingModule } from './route/tarification-forfaitaire-routing.module';

@NgModule({
  imports: [SharedModule, TarificationForfaitaireRoutingModule],
  declarations: [
    TarificationForfaitaireComponent,
    TarificationForfaitaireDetailComponent,
    TarificationForfaitaireUpdateComponent,
    TarificationForfaitaireDeleteDialogComponent,
  ],
  entryComponents: [TarificationForfaitaireDeleteDialogComponent],
})
export class TarificationForfaitaireModule {}

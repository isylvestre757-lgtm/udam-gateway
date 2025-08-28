import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { TitulaireComponent } from './list/titulaire.component';
import { TitulaireDetailComponent } from './detail/titulaire-detail.component';
import { TitulaireUpdateComponent } from './update/titulaire-update.component';
import { TitulaireDeleteDialogComponent } from './delete/titulaire-delete-dialog.component';
import { TitulaireRoutingModule } from './route/titulaire-routing.module';

@NgModule({
  imports: [SharedModule, TitulaireRoutingModule],
  declarations: [TitulaireComponent, TitulaireDetailComponent, TitulaireUpdateComponent, TitulaireDeleteDialogComponent],
  entryComponents: [TitulaireDeleteDialogComponent],
})
export class TitulaireModule {}

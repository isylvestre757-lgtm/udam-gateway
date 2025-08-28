import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { ProfilPrestataireComponent } from './list/profil-prestataire.component';
import { ProfilPrestataireDetailComponent } from './detail/profil-prestataire-detail.component';
import { ProfilPrestataireUpdateComponent } from './update/profil-prestataire-update.component';
import { ProfilPrestataireDeleteDialogComponent } from './delete/profil-prestataire-delete-dialog.component';
import { ProfilPrestataireRoutingModule } from './route/profil-prestataire-routing.module';

@NgModule({
  imports: [SharedModule, ProfilPrestataireRoutingModule],
  declarations: [
    ProfilPrestataireComponent,
    ProfilPrestataireDetailComponent,
    ProfilPrestataireUpdateComponent,
    ProfilPrestataireDeleteDialogComponent,
  ],
  entryComponents: [ProfilPrestataireDeleteDialogComponent],
})
export class ProfilPrestataireModule {}

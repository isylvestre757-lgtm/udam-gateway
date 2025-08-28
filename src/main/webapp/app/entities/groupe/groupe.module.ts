import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { GroupeComponent } from './list/groupe.component';
import { GroupeDetailComponent } from './detail/groupe-detail.component';
import { GroupeUpdateComponent } from './update/groupe-update.component';
import { GroupeDeleteDialogComponent } from './delete/groupe-delete-dialog.component';
import { GroupeRoutingModule } from './route/groupe-routing.module';
import { AcompteComponent } from 'app/entities/groupe/acompte.component';
import { GroupeDetailAdhesionComponent } from 'app/entities/groupe/detailAdhesion/groupe-detail.component';

@NgModule({
  imports: [SharedModule, GroupeRoutingModule],
  declarations: [
    GroupeComponent,
    GroupeDetailComponent,
    GroupeDetailAdhesionComponent,
    GroupeUpdateComponent,
    GroupeDeleteDialogComponent,
    AcompteComponent,
    AcompteComponent,
  ],
  entryComponents: [GroupeDeleteDialogComponent],
})
export class GroupeModule {}

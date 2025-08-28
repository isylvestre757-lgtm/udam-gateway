import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { TypeCotisationComponent } from './list/type-cotisation.component';
import { TypeCotisationDetailComponent } from './detail/type-cotisation-detail.component';
import { TypeCotisationUpdateComponent } from './update/type-cotisation-update.component';
import { TypeCotisationDeleteDialogComponent } from './delete/type-cotisation-delete-dialog.component';
import { TypeCotisationRoutingModule } from './route/type-cotisation-routing.module';

@NgModule({
  imports: [SharedModule, TypeCotisationRoutingModule],
  declarations: [
    TypeCotisationComponent,
    TypeCotisationDetailComponent,
    TypeCotisationUpdateComponent,
    TypeCotisationDeleteDialogComponent,
  ],
  entryComponents: [TypeCotisationDeleteDialogComponent],
})
export class TypeCotisationModule {}

import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { TypePieceComponent } from './list/type-piece.component';
import { TypePieceDetailComponent } from './detail/type-piece-detail.component';
import { TypePieceUpdateComponent } from './update/type-piece-update.component';
import { TypePieceDeleteDialogComponent } from './delete/type-piece-delete-dialog.component';
import { TypePieceRoutingModule } from './route/type-piece-routing.module';

@NgModule({
  imports: [SharedModule, TypePieceRoutingModule],
  declarations: [TypePieceComponent, TypePieceDetailComponent, TypePieceUpdateComponent, TypePieceDeleteDialogComponent],
  entryComponents: [TypePieceDeleteDialogComponent],
})
export class TypePieceModule {}

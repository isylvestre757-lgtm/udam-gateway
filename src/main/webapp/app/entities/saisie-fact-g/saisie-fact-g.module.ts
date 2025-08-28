import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { SaisieFactGComponent } from './list/saisie-fact-g.component';
import { SaisieFactGDetailComponent } from './detail/saisie-fact-g-detail.component';
import { SaisieFactGUpdateComponent } from './update/saisie-fact-g-update.component';
import { SaisieFactGDeleteDialogComponent } from './delete/saisie-fact-g-delete-dialog.component';
import { SaisieFactGRoutingModule } from './route/saisie-fact-g-routing.module';
import { DatePipe } from '@angular/common';

@NgModule({
  imports: [SharedModule, SaisieFactGRoutingModule],
  declarations: [SaisieFactGComponent, SaisieFactGDetailComponent, SaisieFactGUpdateComponent, SaisieFactGDeleteDialogComponent],
  entryComponents: [SaisieFactGDeleteDialogComponent],
  providers: [DatePipe],
})
export class SaisieFactGModule {}

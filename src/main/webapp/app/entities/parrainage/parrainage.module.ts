import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AppModule } from 'app/app.module';
import { parrainagePopupRoute, parrainageRoute, ParrainageRoutingModule } from './parrainage.route';
import { ParrainageComponent } from './parrainage.component';
import { ParrainageDetailComponent } from './parrainage-detail.component';
import { ParrainageUpdateComponent } from './parrainage-update.component';
import { ParrainageTraiteComponent } from './parrainage-traite.component';
import { ParrainageTraiteDetailComponent } from './parrainage-traite-detail.component';
import { ParrainageDeleteDialogComponent, ParrainageDeletePopupComponent } from './parrainage-delete-dialog.component';
import { SharedModule } from 'app/shared/shared.module';
import { DatePipe } from '@angular/common';
import { ConfirmationDialogService } from 'app/confirmation-dialog/confirmation-dialog.service';
import { AddBeneficiaireDialogComponent } from './add-beneficiaire-dialog.component';

const ENTITY_STATES = [...parrainageRoute, ...parrainagePopupRoute];

@NgModule({
  imports: [SharedModule, ParrainageRoutingModule],
  declarations: [
    ParrainageComponent,
    ParrainageDetailComponent,
    ParrainageUpdateComponent,
    ParrainageTraiteComponent,
    ParrainageTraiteDetailComponent,
    ParrainageDeleteDialogComponent,
    ParrainageDeletePopupComponent,
    AddBeneficiaireDialogComponent,
  ],
  entryComponents: [
    ParrainageComponent,
    ParrainageUpdateComponent,
    ParrainageTraiteComponent,
    ParrainageTraiteDetailComponent,
    ParrainageDeleteDialogComponent,
    ParrainageDeletePopupComponent,
    AddBeneficiaireDialogComponent,
  ],
  providers: [
    DatePipe, // Add DatePipe to the providers array
    ConfirmationDialogService,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ParrainageModule {}

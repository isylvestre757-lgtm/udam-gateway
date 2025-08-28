import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { ConventionComponent } from './list/convention.component';
import { ConventionDetailComponent } from './detail/convention-detail.component';
import { ConventionUpdateComponent } from './update/convention-update.component';
import { ConventionDeleteDialogComponent } from './delete/convention-delete-dialog.component';
import { ConventionRoutingModule } from './route/convention-routing.module';
import { PrestataireComponent } from './popup/prestataire.component';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PieceAdministrativeComponent } from './piece-administrative';
import { DocumentAdministratifDeleteDialogComponent } from '../document-administratif/delete/document-administratif-delete-dialog.component';
import { ConventionPaquetPrestationComponent } from './popup/convention-paquet-unite-prestation.component';

@NgModule({
  imports: [SharedModule, ConventionRoutingModule, ReactiveFormsModule],
  declarations: [
    ConventionComponent,
    ConventionDetailComponent,
    ConventionUpdateComponent,
    ConventionDeleteDialogComponent,
    DocumentAdministratifDeleteDialogComponent,
    PieceAdministrativeComponent,
    PrestataireComponent,
    ConventionPaquetPrestationComponent,
  ],
  entryComponents: [ConventionDeleteDialogComponent, DocumentAdministratifDeleteDialogComponent, PrestataireComponent],
})
export class ConventionModule {}

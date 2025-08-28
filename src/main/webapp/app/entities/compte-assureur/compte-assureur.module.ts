import { DatePipe } from '@angular/common';
import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { CompteAssureurListComponent } from './list/compte-assureur-list.component';
import { CompteAssureurRoutingModule } from './route/compte-assureur-routing.module';
import { CompteAssureurAdduserComponent } from './add/compte-assureur-adduser.component';
import { CompteAssureurUpdateComponent } from './update/compte-assureur-update.component';
import { CompteAssureurDeleteUserDialogComponent } from './delete/compte-assureur-delete-user-dialog.component';
import { CompteAssureurChangePasswordDialogComponent } from './traitement/compte-assureur-change-password-dialog.component';
import { CompteAssureurDetailComponent } from './detail/compte-assureur-detail.component';

@NgModule({
  imports: [SharedModule, CompteAssureurRoutingModule],
  providers: [DatePipe],
  declarations: [
    CompteAssureurListComponent,
    CompteAssureurAdduserComponent,
    CompteAssureurUpdateComponent,
    CompteAssureurDeleteUserDialogComponent,
    CompteAssureurChangePasswordDialogComponent,
    CompteAssureurDetailComponent,
  ],
  entryComponents: [CompteAssureurDeleteUserDialogComponent, CompteAssureurChangePasswordDialogComponent],
})
export class CompteAssureurModule {}

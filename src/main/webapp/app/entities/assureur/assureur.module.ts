import { DatePipe } from '@angular/common';
import { NgModule } from '@angular/core';

import { SharedModule } from 'app/shared/shared.module';
import { AssureurComponent } from './list/assureur.component';
import { AssureurRoutingModule } from './route/assureur-routing.module';
import { AssureurUpdateComponent } from './update/assureur-update.component';
import { AssureurDetailComponent } from './detail/assureur-detail.component';
import { AssureurDeleteUserDialogComponent } from './listuser/assureur-delete-user-dialog.component';
import { AssureurListuserComponent } from './listuser/assureur-listuser.component';

@NgModule({
  imports: [SharedModule, AssureurRoutingModule],
  providers: [DatePipe],
  declarations: [
    AssureurComponent,
    AssureurUpdateComponent,
    AssureurDetailComponent,
    AssureurListuserComponent,
    AssureurDeleteUserDialogComponent,
  ],
  entryComponents: [AssureurDetailComponent, AssureurDeleteUserDialogComponent],
})
export class AssureurModule {}

import { NgModule } from '@angular/core';
import { SharedModule } from 'app/shared/shared.module';
import { AccountCotisationComponent } from './list/account-cotisation.component';
import { AccountCotisationDetailComponent } from './detail/account-cotisation-detail.component';
import { AccountCotisationUpdateComponent } from './update/account-cotisation-update.component';
import { AccountCotisationDeleteDialogComponent } from './delete/account-cotisation-delete-dialog.component';
import { AccountCotisationRoutingModule } from './route/account-cotisation-routing.module';

@NgModule({
  imports: [SharedModule, AccountCotisationRoutingModule],
  declarations: [
    AccountCotisationComponent,
    AccountCotisationDetailComponent,
    AccountCotisationUpdateComponent,
    AccountCotisationDeleteDialogComponent,
  ],
  entryComponents: [AccountCotisationDeleteDialogComponent],
})
export class AccountCotisationModule {}

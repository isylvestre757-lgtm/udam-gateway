import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { AccountCotisationComponent } from '../list/account-cotisation.component';
import { AccountCotisationDetailComponent } from '../detail/account-cotisation-detail.component';
import { AccountCotisationUpdateComponent } from '../update/account-cotisation-update.component';
import { AccountCotisationRoutingResolveService } from './account-cotisation-routing-resolve.service';

const accountCotisationRoute: Routes = [
  {
    path: '',
    component: AccountCotisationComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: AccountCotisationDetailComponent,
    resolve: {
      accountCotisation: AccountCotisationRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: AccountCotisationUpdateComponent,
    resolve: {
      accountCotisation: AccountCotisationRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: AccountCotisationUpdateComponent,
    resolve: {
      accountCotisation: AccountCotisationRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(accountCotisationRoute)],
  exports: [RouterModule],
})
export class AccountCotisationRoutingModule {}

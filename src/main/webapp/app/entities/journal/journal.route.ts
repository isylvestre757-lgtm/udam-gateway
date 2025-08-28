import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JournalService } from './journal.service';
import { JournalComponent } from './journal.component';
import { JournalDetailComponent } from './journal-detail.component';
import { JournalUpdateComponent } from './journal-update.component';
// import { JournalDeletePopupComponent } from './journal-delete-dialog.component';
import { IJournal, Journal } from './model/journal.model';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { JournalRoutingResolveService } from './journal-routing-resolve.service';

export const journalRoute: Routes = [
  {
    path: '',
    component: JournalComponent,
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'Journals',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: JournalDetailComponent,
    resolve: {
      journal: JournalRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Journals',
    },
    canActivate: [UserRouteAccessService],
  },
  // {
  //     path: 'journal-comptable',
  //     component: JournalComptableComponent,
  //     resolve: {
  //         journal: JournalResolve
  //     },
  //     data: {
  //         authorities: ['ROLE_USER'],
  //         pageTitle: 'Journals'
  //     },
  //     canActivate: [UserRouteAccessService]
  // },
  {
    path: 'new',
    component: JournalUpdateComponent,
    resolve: {
      journal: JournalRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Journals',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: JournalUpdateComponent,
    resolve: {
      journal: JournalRoutingResolveService,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Journals',
    },
    canActivate: [UserRouteAccessService],
  },
];

// export const journalPopupRoute: Routes = [
//   {
//     path: ':id/delete',
//     component: JournalDeletePopupComponent,
//     resolve: {
//       journal: JournalRoutingResolveService,
//     },
//     data: {
//       authorities: ['ROLE_USER'],
//       pageTitle: 'Journals',
//     },
//     canActivate: [UserRouteAccessService],
//     outlet: 'popup',
//   },
// ];

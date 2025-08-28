import { Injectable } from '@angular/core';
import { Routes, Resolve } from '@angular/router';
import { JournalComptableComponent } from './journal-comptable.component';
import { EtatsComponent } from './etats.component';
import { CompteResultatComponent } from './compte-resultat.component';
import { BilanActifComponent } from './bilan-actif.component';
import { BilanPassifComponent } from './bilan-passif.component';
import { BilanOuvertureComponent } from './bilan-ouverture.component';
import { BalanceGeneraleComponent } from './balance-generale.component';
import { IJournal } from '../journal/model/journal.model';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';

@Injectable({ providedIn: 'root' })
export class JournalResolve implements Resolve<IJournal> {
  resolve(
    route: import('@angular/router').ActivatedRouteSnapshot,
    state: import('@angular/router').RouterStateSnapshot
  ): IJournal | import('rxjs').Observable<IJournal> | Promise<IJournal> {
    throw new Error('Method not implemented.');
  }
  //     constructor(private service: JournalService) {}

  //     resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IJournal> {
  //         const id = route.params['id'] ? route.params['id'] : null;
  //         if (id) {
  //             return this.service.find(id).pipe(
  //                 filter((response: HttpResponse<Journal>) => response.ok),
  //                 map((journal: HttpResponse<Journal>) => journal.body)
  //             );
  //         }
  //         return of(new Journal());
  //     }
}

export const etatsRoute: Routes = [
  {
    path: '',
    component: EtatsComponent,
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'Etats',
    },
    canActivate: [UserRouteAccessService],
  },

  {
    path: 'journal-comptable',
    component: JournalComptableComponent,
    resolve: {
      // journal: JournalResolve
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Journal Comptable',
    },
    canActivate: [UserRouteAccessService],
  },

  {
    path: 'compte-resultat',
    component: CompteResultatComponent,
    resolve: {
      // journal: JournalResolve
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Compte Resultat',
    },
    canActivate: [UserRouteAccessService],
  },

  {
    path: 'bilan-ouverture',
    component: BilanOuvertureComponent,
    resolve: {},
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Bilan Ouverture',
    },
    canActivate: [UserRouteAccessService],
  },

  {
    path: 'bilan-actif',
    component: BilanActifComponent,
    resolve: {},
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Bilan Actif',
    },
    canActivate: [UserRouteAccessService],
  },

  {
    path: 'bilan-passif',
    component: BilanPassifComponent,
    resolve: {},
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Bilan Passif',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'balance-generale',
    component: BalanceGeneraleComponent,
    resolve: {},
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Balance Générale',
    },
    canActivate: [UserRouteAccessService],
  },
];

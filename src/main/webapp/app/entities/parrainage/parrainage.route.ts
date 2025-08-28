import { Injectable, NgModule } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes, RouterModule, Router } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { EMPTY, Observable, of } from 'rxjs';
import { filter, map, mergeMap } from 'rxjs/operators';
import { Parrainage } from './parrainage.model';
import { ParrainageService } from './parrainage.service';
import { ParrainageComponent } from './parrainage.component';
import { ParrainageDetailComponent } from './parrainage-detail.component';
import { ParrainageUpdateComponent } from './parrainage-update.component';
import { ParrainageDeletePopupComponent } from './parrainage-delete-dialog.component';
import { IParrainage } from './parrainage.model';
import { ParrainageTraiteComponent } from './parrainage-traite.component';
import { ParrainageTraiteDetailComponent } from './parrainage-traite-detail.component';

@Injectable({ providedIn: 'root' })
export class ParrainageResolve implements Resolve<IParrainage> {
  constructor(private service: ParrainageService, protected router: Router) {}

  /* resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IParrainage> {
    const id = route.params['id'] ? route.params['id'] : null;
    if (id) {
      return this.service.find(id).pipe(
        filter((response: HttpResponse<Parrainage>) => response.ok),
        map((parrainage: HttpResponse<Parrainage>) => parrainage.body!)
      );
    }
    return of(new Parrainage());
  } */

  resolve(route: ActivatedRouteSnapshot): Observable<IParrainage> | Observable<never> {
    const id = route.params['id'];

    if (id) {
      return this.service.find(id).pipe(
        mergeMap((parrainage: HttpResponse<Parrainage>) => {
          if (parrainage.body) {
            return of(parrainage.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new Parrainage());
  }
}

export const parrainageRoute: Routes = [
  {
    path: '',
    component: ParrainageComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: ParrainageDetailComponent,
    resolve: {
      parrainage: ParrainageResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: ParrainageUpdateComponent,
    resolve: {
      parrainage: ParrainageResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Parrainages',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: ParrainageUpdateComponent,
    resolve: {
      parrainage: ParrainageResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Parrainages',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'traitement/:id/view',
    component: ParrainageTraiteDetailComponent,
    resolve: {
      parrainage: ParrainageResolve,
      pagingParams: JhiResolvePagingParams,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Parrainages Traités',
    },
    canActivate: [UserRouteAccessService],
  },

  {
    path: 'traite',
    component: ParrainageTraiteComponent,
    resolve: {
      pagingParams: JhiResolvePagingParams,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Parrainages Traités',
    },
    canActivate: [UserRouteAccessService],
  },
];

export const parrainagePopupRoute: Routes = [
  {
    path: ':id/delete',
    component: ParrainageDeletePopupComponent,
    resolve: {
      parrainage: ParrainageResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Parrainages',
    },
    canActivate: [UserRouteAccessService],
    outlet: 'popup',
  },
];

@NgModule({
  imports: [RouterModule.forChild(parrainageRoute), RouterModule.forChild(parrainagePopupRoute)],
  exports: [RouterModule],
})
export class ParrainageRoutingModule {}

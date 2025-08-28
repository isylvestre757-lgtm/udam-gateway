import { Injectable, NgModule } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes, RouterModule, Router } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { EMPTY, Observable, of } from 'rxjs';
import { filter, map, mergeMap } from 'rxjs/operators';
import { Parrain } from './parrain.model';
import { ParrainService } from './parrain.service';
import { ParrainComponent } from './parrain.component';
import { ParrainDetailComponent } from './parrain-detail.component';
import { ParrainUpdateComponent } from './parrain-update.component';
import { ParrainDeletePopupComponent } from './parrain-delete-dialog.component';
import { IParrain } from './parrain.model';

@Injectable({ providedIn: 'root' })
export class ParrainResolve implements Resolve<IParrain> {
  constructor(private service: ParrainService, protected router: Router) {}

  /* resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IParrain> {
    const id = route.params['id'] ? route.params['id'] : null;
    if (id) {
      return this.service.find(id).pipe(
                filter((response: HttpResponse<Parrain>) => response.ok),
                map((parrain: HttpResponse<Parrain>) => parrain.body)
            );
      console.log('"yup');
    }
    return of(new Parrain());
  } */

  resolve(route: ActivatedRouteSnapshot): Observable<IParrain> | Observable<never> {
    const id = route.params['id'];

    if (id) {
      return this.service.find(id).pipe(
        mergeMap((adhesion: HttpResponse<Parrain>) => {
          if (adhesion.body) {
            return of(adhesion.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new Parrain());
  }
}

export const parrainRoute: Routes = [
  {
    path: '',
    component: ParrainComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: ParrainDetailComponent,
    resolve: {
      parrain: ParrainResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: ParrainUpdateComponent,
    resolve: {
      parrain: ParrainResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: ParrainUpdateComponent,
    resolve: {
      parrain: ParrainResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Parrains',
    },
    canActivate: [UserRouteAccessService],
  },
];

export const parrainPopupRoute: Routes = [
  {
    path: ':id/delete',
    component: ParrainDeletePopupComponent,
    resolve: {
      parrain: ParrainResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'Parrains',
    },
    canActivate: [UserRouteAccessService],
    outlet: 'popup',
  },
];

@NgModule({
  imports: [RouterModule.forChild(parrainRoute), RouterModule.forChild(parrainPopupRoute)],
  exports: [RouterModule],
})
export class ParrainRoutingModule {}

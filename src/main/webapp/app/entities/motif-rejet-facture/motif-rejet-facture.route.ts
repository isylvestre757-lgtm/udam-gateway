import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { MotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';
import { MotifRejetFactureService } from './motif-rejet-facture.service';
import { MotifRejetFactureComponent } from './motif-rejet-facture.component';
import { MotifRejetFactureDetailComponent } from './motif-rejet-facture-detail.component';
import { MotifRejetFactureUpdateComponent } from './motif-rejet-facture-update.component';
import { MotifRejetFactureDeletePopupComponent } from './motif-rejet-facture-delete-dialog.component';
import { IMotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';

@Injectable({ providedIn: 'root' })
export class MotifRejetFactureResolve implements Resolve<IMotifRejetFacture> {
  resolve(
    route: import('@angular/router').ActivatedRouteSnapshot,
    state: import('@angular/router').RouterStateSnapshot
  ): IMotifRejetFacture | import('rxjs').Observable<IMotifRejetFacture> | Promise<IMotifRejetFacture> {
    throw new Error('Method not implemented.');
  }
  /*  constructor(private service: MotifRejetFactureService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IMotifRejetFacture> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<MotifRejetFacture>) => response.ok),
                map((motifRejetFacture: HttpResponse<MotifRejetFacture>) => motifRejetFacture.body)
            );
        }
        return of(new MotifRejetFacture());
    }*/
}

export const motifRejetFactureRoute: Routes = [
  {
    path: '',
    component: MotifRejetFactureComponent,
    resolve: {
      pagingParams: JhiResolvePagingParams,
    },
    data: {
      authorities: ['ROLE_USER'],
      defaultSort: 'id,asc',
      pageTitle: 'MotifRejetFactures',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: MotifRejetFactureDetailComponent,
    resolve: {
      motifRejetFacture: MotifRejetFactureResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'MotifRejetFactures',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: MotifRejetFactureUpdateComponent,
    resolve: {
      motifRejetFacture: MotifRejetFactureResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'MotifRejetFactures',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: MotifRejetFactureUpdateComponent,
    resolve: {
      motifRejetFacture: MotifRejetFactureResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'MotifRejetFactures',
    },
    canActivate: [UserRouteAccessService],
  },
];

export const motifRejetFacturePopupRoute: Routes = [
  {
    path: ':id/delete',
    component: MotifRejetFactureDeletePopupComponent,
    resolve: {
      motifRejetFacture: MotifRejetFactureResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'MotifRejetFactures',
    },
    canActivate: [UserRouteAccessService],
    outlet: 'popup',
  },
];

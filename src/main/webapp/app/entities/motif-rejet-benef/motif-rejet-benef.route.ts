import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { IMotifRejetBenef } from 'app/shared/model/motif-rejet-benef.model';

@Injectable({ providedIn: 'root' })
export class MotifRejetBenefResolve implements Resolve<IMotifRejetBenef> {
  resolve(
    route: import('@angular/router').ActivatedRouteSnapshot,
    state: import('@angular/router').RouterStateSnapshot
  ): IMotifRejetBenef | import('rxjs').Observable<IMotifRejetBenef> | Promise<IMotifRejetBenef> {
    throw new Error('Method not implemented.');
  }
  /*  constructor(private service: MotifRejetBenefService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IMotifRejetBenef> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<MotifRejetBenef>) => response.ok),
                map((motifRejetBenef: HttpResponse<MotifRejetBenef>) => motifRejetBenef.body)
            );
        }
        return of(new MotifRejetBenef());
    }*/
}

export const motifRejetBenefRoute: Routes = [];

export const motifRejetBenefPopupRoute: Routes = [];

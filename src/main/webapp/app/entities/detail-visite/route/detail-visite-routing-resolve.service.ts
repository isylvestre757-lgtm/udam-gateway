import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IDetailVisite, DetailVisite } from '../detail-visite.model';
import { DetailVisiteService } from '../service/detail-visite.service';

@Injectable({ providedIn: 'root' })
export class DetailVisiteRoutingResolveService implements Resolve<IDetailVisite> {
  constructor(protected service: DetailVisiteService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IDetailVisite> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((detailVisite: HttpResponse<DetailVisite>) => {
          if (detailVisite.body) {
            return of(detailVisite.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new DetailVisite());
  }
}

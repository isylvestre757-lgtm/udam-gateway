import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IDetailConvention, DetailConvention } from '../detail-convention.model';
import { DetailConventionService } from '../service/detail-convention.service';

@Injectable({ providedIn: 'root' })
export class DetailConventionRoutingResolveService implements Resolve<IDetailConvention> {
  constructor(protected service: DetailConventionService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IDetailConvention> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((detailConvention: HttpResponse<DetailConvention>) => {
          if (detailConvention.body) {
            return of(detailConvention.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new DetailConvention());
  }
}

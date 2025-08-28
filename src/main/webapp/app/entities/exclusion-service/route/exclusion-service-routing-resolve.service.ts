import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IExclusionService, ExclusionService } from '../exclusion-service.model';
import { ExclusionServiceService } from '../service/exclusion-service.service';

@Injectable({ providedIn: 'root' })
export class ExclusionServiceRoutingResolveService implements Resolve<IExclusionService> {
  constructor(protected service: ExclusionServiceService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IExclusionService> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((exclusionService: HttpResponse<ExclusionService>) => {
          if (exclusionService.body) {
            return of(exclusionService.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new ExclusionService());
  }
}

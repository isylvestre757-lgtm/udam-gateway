import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IExclusionPrestation, ExclusionPrestation } from '../exclusion-prestation.model';
import { ExclusionPrestationService } from '../service/exclusion-prestation.service';

@Injectable({ providedIn: 'root' })
export class ExclusionPrestationRoutingResolveService implements Resolve<IExclusionPrestation> {
  constructor(protected service: ExclusionPrestationService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IExclusionPrestation> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((exclusionPrestation: HttpResponse<ExclusionPrestation>) => {
          if (exclusionPrestation.body) {
            return of(exclusionPrestation.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new ExclusionPrestation());
  }
}

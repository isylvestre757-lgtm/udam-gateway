import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { IRegimeTypePlanComptable, RegimeTypePlanComptable } from './regime-type-plan-comptable.model';
import { RegimeTypePlanComptableService } from './regime-type-plan-comptable.service';

@Injectable({ providedIn: 'root' })
export class RegimeTypePlanComptableRoutingResolveService implements Resolve<IRegimeTypePlanComptable> {
  constructor(protected service: RegimeTypePlanComptableService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IRegimeTypePlanComptable> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((regimeTypePlanComptable: HttpResponse<RegimeTypePlanComptable>) => {
          if (regimeTypePlanComptable.body) {
            return of(regimeTypePlanComptable.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new RegimeTypePlanComptable());
  }
}

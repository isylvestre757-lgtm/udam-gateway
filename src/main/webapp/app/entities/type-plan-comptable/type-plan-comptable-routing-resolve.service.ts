import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { ITypePlanComptable, TypePlanComptable } from './model/type-plan-comptable.model';
import { TypePlanComptableService } from './type-plan-comptable.service';

@Injectable({ providedIn: 'root' })
export class TypePlanComptableRoutingResolveService implements Resolve<ITypePlanComptable> {
  constructor(protected service: TypePlanComptableService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITypePlanComptable> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((typePlanComptable: HttpResponse<TypePlanComptable>) => {
          if (typePlanComptable.body) {
            return of(typePlanComptable.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new TypePlanComptable());
  }
}

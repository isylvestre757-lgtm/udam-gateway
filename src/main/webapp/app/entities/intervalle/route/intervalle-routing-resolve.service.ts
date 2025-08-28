import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IIntervalle, Intervalle } from '../intervalle.model';
import { IntervalleService } from '../service/intervalle.service';

@Injectable({ providedIn: 'root' })
export class IntervalleRoutingResolveService implements Resolve<IIntervalle> {
  constructor(protected service: IntervalleService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IIntervalle> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((intervalle: HttpResponse<Intervalle>) => {
          if (intervalle.body) {
            return of(intervalle.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new Intervalle());
  }
}

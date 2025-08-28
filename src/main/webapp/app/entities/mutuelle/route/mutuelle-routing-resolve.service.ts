import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IMutuelle, Mutuelle } from '../mutuelle.model';
import { MutuelleService } from '../service/mutuelle.service';

@Injectable({ providedIn: 'root' })
export class MutuelleRoutingResolveService implements Resolve<IMutuelle> {
  constructor(protected service: MutuelleService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IMutuelle> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((mutuelle: HttpResponse<Mutuelle>) => {
          if (mutuelle.body) {
            return of(mutuelle.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new Mutuelle());
  }
}

import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IMedicamentEligible, MedicamentEligible } from '../medicament-eligible.model';
import { MedicamentEligibleService } from '../service/medicament-eligible.service';

@Injectable({ providedIn: 'root' })
export class MedicamentEligibleRoutingResolveService implements Resolve<IMedicamentEligible> {
  constructor(protected service: MedicamentEligibleService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IMedicamentEligible> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((medicamentEligible: HttpResponse<MedicamentEligible>) => {
          if (medicamentEligible.body) {
            return of(medicamentEligible.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new MedicamentEligible());
  }
}

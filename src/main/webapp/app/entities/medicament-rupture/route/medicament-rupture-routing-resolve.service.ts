import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IMedicamentRupture, MedicamentRupture } from '../medicament-rupture.model';
import { MedicamentRuptureService } from '../service/medicament-rupture.service';

@Injectable({ providedIn: 'root' })
export class MedicamentRuptureRoutingResolveService implements Resolve<IMedicamentRupture> {
  constructor(protected service: MedicamentRuptureService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IMedicamentRupture> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((medicamentRupture: HttpResponse<MedicamentRupture>) => {
          if (medicamentRupture.body) {
            return of(medicamentRupture.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new MedicamentRupture());
  }
}

import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IBonPharmacie, BonPharmacie } from '../bon-pharmacie.model';
import { BonPharmacieService } from '../service/bon-pharmacie.service';

@Injectable({ providedIn: 'root' })
export class BonPharmacieRoutingResolveService implements Resolve<IBonPharmacie> {
  constructor(protected service: BonPharmacieService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IBonPharmacie> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((bonPharmacie: HttpResponse<BonPharmacie>) => {
          if (bonPharmacie.body) {
            return of(bonPharmacie.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new BonPharmacie());
  }
}

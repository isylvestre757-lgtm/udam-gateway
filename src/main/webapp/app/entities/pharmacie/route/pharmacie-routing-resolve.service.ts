import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IPharmacie, Pharmacie } from '../pharmacie.model';
import { PharmacieService } from '../service/pharmacie.service';

@Injectable({ providedIn: 'root' })
export class PharmacieRoutingResolveService implements Resolve<IPharmacie> {
  constructor(protected service: PharmacieService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IPharmacie> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((pharmacie: HttpResponse<Pharmacie>) => {
          if (pharmacie.body) {
            return of(pharmacie.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new Pharmacie());
  }
}

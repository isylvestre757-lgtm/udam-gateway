import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IPaquetSoinServiceOffert, PaquetSoinServiceOffert } from '../paquet-soin-service-offert.model';
import { PaquetSoinServiceOffertService } from '../service/paquet-soin-service-offert.service';

@Injectable({ providedIn: 'root' })
export class PaquetSoinServiceOffertRoutingResolveService implements Resolve<IPaquetSoinServiceOffert> {
  constructor(protected service: PaquetSoinServiceOffertService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IPaquetSoinServiceOffert> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((paquetSoinServiceOffert: HttpResponse<PaquetSoinServiceOffert>) => {
          if (paquetSoinServiceOffert.body) {
            return of(paquetSoinServiceOffert.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new PaquetSoinServiceOffert());
  }
}

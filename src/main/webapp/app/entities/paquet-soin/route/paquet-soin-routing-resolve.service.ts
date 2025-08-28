import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IPaquetSoin, PaquetSoin } from '../paquet-soin.model';
import { PaquetSoinService } from '../service/paquet-soin.service';

@Injectable({ providedIn: 'root' })
export class PaquetSoinRoutingResolveService implements Resolve<IPaquetSoin> {
  constructor(protected service: PaquetSoinService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IPaquetSoin> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((paquetSoin: HttpResponse<PaquetSoin>) => {
          if (paquetSoin.body) {
            return of(paquetSoin.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new PaquetSoin());
  }
}

import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IPrestataireSoin, PrestataireSoin } from '../prestataire-soin.model';
import { PrestataireSoinService } from '../service/prestataire-soin.service';

@Injectable({ providedIn: 'root' })
export class PrestataireSoinRoutingResolveService implements Resolve<IPrestataireSoin> {
  constructor(protected service: PrestataireSoinService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IPrestataireSoin> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((prestataireSoin: HttpResponse<PrestataireSoin>) => {
          if (prestataireSoin.body) {
            return of(prestataireSoin.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new PrestataireSoin());
  }
}

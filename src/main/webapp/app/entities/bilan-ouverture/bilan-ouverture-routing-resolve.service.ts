import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { BilanOuverture, IBilanOuverture } from './model/bilan-ouverture.model';
import { BilanOuvertureService } from '.';

@Injectable({ providedIn: 'root' })
export class BilanOuvertureRoutingResolveService implements Resolve<IBilanOuverture> {
  constructor(protected service: BilanOuvertureService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IBilanOuverture> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((bilanOuverture: HttpResponse<BilanOuverture>) => {
          if (bilanOuverture.body) {
            return of(bilanOuverture.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new BilanOuverture());
  }
}

import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ICarte, Carte } from '../carte.model';
import { CarteService } from '../service/carte.service';

@Injectable({ providedIn: 'root' })
export class CarteRoutingResolveService implements Resolve<ICarte> {
  constructor(protected service: CarteService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ICarte> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((carte: HttpResponse<Carte>) => {
          if (carte.body) {
            return of(carte.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new Carte());
  }
}

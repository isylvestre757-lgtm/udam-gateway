import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITraitementOrdonnance, TraitementOrdonnance } from '../traitement-ordonnance.model';
import { TraitementOrdonnanceService } from '../service/traitement-ordonnance.service';

@Injectable({ providedIn: 'root' })
export class TraitementOrdonnanceRoutingResolveService implements Resolve<ITraitementOrdonnance> {
  constructor(protected service: TraitementOrdonnanceService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITraitementOrdonnance> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((traitementOrdonnance: HttpResponse<TraitementOrdonnance>) => {
          if (traitementOrdonnance.body) {
            return of(traitementOrdonnance.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new TraitementOrdonnance());
  }
}

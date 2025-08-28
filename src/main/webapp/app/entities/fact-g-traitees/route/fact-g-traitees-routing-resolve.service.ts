import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { FactGTraiteesService } from '../service/fact-g-traitees.service';
import { FactureGlobale, IFactureGlobale } from 'app/shared/model/facture-globale.model';

@Injectable({ providedIn: 'root' })
export class FactGTraiteesRoutingResolveService implements Resolve<IFactureGlobale> {
  constructor(protected service: FactGTraiteesService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IFactureGlobale> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((factGTraitees: HttpResponse<FactureGlobale>) => {
          if (factGTraitees.body) {
            return of(factGTraitees.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new FactureGlobale());
  }
}

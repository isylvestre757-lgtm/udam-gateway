import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITarificationForfaitaire, TarificationForfaitaire } from '../tarification-forfaitaire.model';
import { TarificationForfaitaireService } from '../service/tarification-forfaitaire.service';

@Injectable({ providedIn: 'root' })
export class TarificationForfaitaireRoutingResolveService implements Resolve<ITarificationForfaitaire> {
  constructor(protected service: TarificationForfaitaireService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITarificationForfaitaire> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((tarificationForfaitaire: HttpResponse<TarificationForfaitaire>) => {
          if (tarificationForfaitaire.body) {
            return of(tarificationForfaitaire.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new TarificationForfaitaire());
  }
}

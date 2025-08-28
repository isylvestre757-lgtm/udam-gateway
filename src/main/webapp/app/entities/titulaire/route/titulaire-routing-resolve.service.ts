import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITitulaire, Titulaire } from '../titulaire.model';
import { TitulaireService } from '../service/titulaire.service';

@Injectable({ providedIn: 'root' })
export class TitulaireRoutingResolveService implements Resolve<ITitulaire> {
  constructor(protected service: TitulaireService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITitulaire> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((titulaire: HttpResponse<Titulaire>) => {
          if (titulaire.body) {
            return of(titulaire.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new Titulaire());
  }
}

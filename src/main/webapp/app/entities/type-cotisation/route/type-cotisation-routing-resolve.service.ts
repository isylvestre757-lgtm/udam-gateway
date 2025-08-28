import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITypeCotisation, TypeCotisation } from '../type-cotisation.model';
import { TypeCotisationService } from '../service/type-cotisation.service';

@Injectable({ providedIn: 'root' })
export class TypeCotisationRoutingResolveService implements Resolve<ITypeCotisation> {
  constructor(protected service: TypeCotisationService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITypeCotisation> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((typeCotisation: HttpResponse<TypeCotisation>) => {
          if (typeCotisation.body) {
            return of(typeCotisation.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new TypeCotisation());
  }
}

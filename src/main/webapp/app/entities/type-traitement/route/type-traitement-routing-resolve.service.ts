import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITypeTraitement, TypeTraitement } from '../type-traitement.model';
import { TypeTraitementService } from '../service/type-traitement.service';

@Injectable({ providedIn: 'root' })
export class TypeTraitementRoutingResolveService implements Resolve<ITypeTraitement> {
  constructor(protected service: TypeTraitementService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITypeTraitement> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((typeTraitement: HttpResponse<TypeTraitement>) => {
          if (typeTraitement.body) {
            return of(typeTraitement.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new TypeTraitement());
  }
}

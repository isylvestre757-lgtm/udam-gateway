import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITypeGroupe, TypeGroupe } from '../type-groupe.model';
import { TypeGroupeService } from '../service/type-groupe.service';

@Injectable({ providedIn: 'root' })
export class TypeGroupeRoutingResolveService implements Resolve<ITypeGroupe> {
  constructor(protected service: TypeGroupeService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITypeGroupe> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((typeGroupe: HttpResponse<TypeGroupe>) => {
          if (typeGroupe.body) {
            return of(typeGroupe.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new TypeGroupe());
  }
}

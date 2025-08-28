import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITypeBeneficiaire, TypeBeneficiaire } from '../type-beneficiaire.model';
import { TypeBeneficiaireService } from '../service/type-beneficiaire.service';

@Injectable({ providedIn: 'root' })
export class TypeBeneficiaireRoutingResolveService implements Resolve<ITypeBeneficiaire> {
  constructor(protected service: TypeBeneficiaireService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITypeBeneficiaire> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((typeBeneficiaire: HttpResponse<TypeBeneficiaire>) => {
          if (typeBeneficiaire.body) {
            return of(typeBeneficiaire.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new TypeBeneficiaire());
  }
}

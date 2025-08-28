import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IExclusionMedicament, ExclusionMedicament } from '../exclusion-medicament.model';
import { ExclusionMedicamentService } from '../service/exclusion-medicament.service';

@Injectable({ providedIn: 'root' })
export class ExclusionServiceRoutingResolveService implements Resolve<IExclusionMedicament> {
  constructor(protected medicament: ExclusionMedicamentService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IExclusionMedicament> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.medicament.find(id).pipe(
        mergeMap((exclusionMedicament: HttpResponse<ExclusionMedicament>) => {
          if (exclusionMedicament.body) {
            return of(exclusionMedicament.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new ExclusionMedicament());
  }
}

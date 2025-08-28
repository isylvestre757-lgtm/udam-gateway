import { IFactureIndividuel } from './../../../shared/model/facture-individuel.model';
import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { FactIndivGenService } from '../service/fact-indiv-gen.service';
import { FactureIndividuel } from '../../../shared/model/facture-individuel.model';

@Injectable({ providedIn: 'root' })
export class FactIndivGenRoutingResolveService implements Resolve<IFactureIndividuel> {
  constructor(protected service: FactIndivGenService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IFactureIndividuel> | Observable<never> {
    const id = route.params['id'];
    // console.log(" const id ", id )
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((factIndivGen: HttpResponse<FactureIndividuel>) => {
          if (factIndivGen.body) {
            return of(factIndivGen.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new FactureIndividuel());
  }
}

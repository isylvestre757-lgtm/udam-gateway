import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { ReceptionFactGService } from '../service/reception-fact-g.service';
import { FactureGlobale, IFactureGlobale } from 'app/shared/model/facture-globale.model';

@Injectable({ providedIn: 'root' })
export class ReceptionFactGRoutingResolveService implements Resolve<IFactureGlobale> {
  constructor(protected service: ReceptionFactGService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IFactureGlobale> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((receptionFactG: HttpResponse<FactureGlobale>) => {
          if (receptionFactG.body) {
            return of(receptionFactG.body);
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

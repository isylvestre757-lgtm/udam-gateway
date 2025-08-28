import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { TraitementFactGService } from '../service/traitement-fact-g.service';
import { FactureGlobale, IFactureGlobale } from 'app/shared/model/facture-globale.model';

@Injectable({ providedIn: 'root' })
export class TraitementFactGRoutingResolveService implements Resolve<IFactureGlobale> {
  constructor(protected service: TraitementFactGService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IFactureGlobale> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((traitementFactG: HttpResponse<IFactureGlobale>) => {
          if (traitementFactG.body) {
            return of(traitementFactG.body);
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

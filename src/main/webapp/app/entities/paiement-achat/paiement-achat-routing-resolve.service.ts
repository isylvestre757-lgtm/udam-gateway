import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { IPaiementAchat, PaiementAchat } from './model/paiement-achat.model';
import { PaiementAchatService } from '.';
@Injectable({ providedIn: 'root' })
export class PaiementAchatRoutingResolveService implements Resolve<IPaiementAchat> {
  constructor(protected service: PaiementAchatService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IPaiementAchat> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((paiementAchat: HttpResponse<PaiementAchat>) => {
          if (paiementAchat.body) {
            return of(paiementAchat.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new PaiementAchat());
  }
}

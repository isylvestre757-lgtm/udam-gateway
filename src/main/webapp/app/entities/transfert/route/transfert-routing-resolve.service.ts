import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITransfert, Transfert } from '../transfert.model';
import { TransfertService } from '../service/transfert.service';

@Injectable({ providedIn: 'root' })
export class TransfertRoutingResolveService implements Resolve<ITransfert> {
  constructor(protected service: TransfertService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITransfert> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((transfert: HttpResponse<Transfert>) => {
          if (transfert.body) {
            return of(transfert.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new Transfert());
  }
}

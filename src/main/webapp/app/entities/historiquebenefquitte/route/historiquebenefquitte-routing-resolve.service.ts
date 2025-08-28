import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IHistoriquebenefquitte, Historiquebenefquitte } from '../historiquebenefquitte.model';
import { HistoriquebenefquitteService } from '../service/historiquebenefquitte.service';

@Injectable({ providedIn: 'root' })
export class HistoriquebenefquitteRoutingResolveService implements Resolve<IHistoriquebenefquitte> {
  constructor(protected service: HistoriquebenefquitteService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IHistoriquebenefquitte> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((historiquebenefquitte: HttpResponse<Historiquebenefquitte>) => {
          if (historiquebenefquitte.body) {
            return of(historiquebenefquitte.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new Historiquebenefquitte());
  }
}

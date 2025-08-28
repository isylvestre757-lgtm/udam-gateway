import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IServiceOffertConvention, ServiceOffertConvention } from '../service-offert-convention.model';
import { ServiceOffertConventionService } from '../service/service-offert-convention.service';

@Injectable({ providedIn: 'root' })
export class ServiceOffertConventionRoutingResolveService implements Resolve<IServiceOffertConvention> {
  constructor(protected service: ServiceOffertConventionService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IServiceOffertConvention> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((serviceOffertConvention: HttpResponse<ServiceOffertConvention>) => {
          if (serviceOffertConvention.body) {
            return of(serviceOffertConvention.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new ServiceOffertConvention());
  }
}

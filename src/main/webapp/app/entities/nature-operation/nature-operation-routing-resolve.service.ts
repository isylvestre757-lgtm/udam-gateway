import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { INatureOperation, NatureOperation } from './model/nature-operation.model';
import { NatureOperationService } from './nature-operation.service';

@Injectable({ providedIn: 'root' })
export class NatureOperationRoutingResolveService implements Resolve<INatureOperation> {
  constructor(protected service: NatureOperationService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<INatureOperation> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((natureOperation: HttpResponse<NatureOperation>) => {
          if (natureOperation.body) {
            return of(natureOperation.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new NatureOperation());
  }
}

import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { RegistreAchatService } from '.';
import { IRegistreAchat, RegistreAchat } from './model/registre-achat.model';
@Injectable({ providedIn: 'root' })
export class RegistreAchatRoutingResolveService implements Resolve<IRegistreAchat> {
  constructor(protected service: RegistreAchatService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IRegistreAchat> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((registreAchat: HttpResponse<RegistreAchat>) => {
          if (registreAchat.body) {
            return of(registreAchat.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new RegistreAchat());
  }
}

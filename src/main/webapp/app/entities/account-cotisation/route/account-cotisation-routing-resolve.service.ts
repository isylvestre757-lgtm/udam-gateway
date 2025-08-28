import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IAccountCotisation, AccountCotisation } from '../account-cotisation.model';
import { AccountCotisationService } from '../service/account-cotisation.service';

@Injectable({ providedIn: 'root' })
export class AccountCotisationRoutingResolveService implements Resolve<IAccountCotisation> {
  constructor(protected service: AccountCotisationService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IAccountCotisation> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((accountCotisation: HttpResponse<AccountCotisation>) => {
          if (accountCotisation.body) {
            return of(accountCotisation.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new AccountCotisation());
  }
}

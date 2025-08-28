import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { IPersonne, Personne } from 'app/shared/model/personne.model';
import { CompteAssureurService } from '../service/compte-assureur.service';

@Injectable({ providedIn: 'root' })
export class CompteAssureurRoutingResolveService implements Resolve<IPersonne> {
  constructor(protected service: CompteAssureurService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IPersonne> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.findPersonneByUserId(id).pipe(
        mergeMap((personne: HttpResponse<IPersonne>) => {
          if (personne.body) {
            return of(personne.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new Personne());
  }
}

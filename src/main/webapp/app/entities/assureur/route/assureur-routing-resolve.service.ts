import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { IStructure, Structure } from 'app/shared/model/structure.model';
import { AssureurService } from '../service/assureur.service';

@Injectable({ providedIn: 'root' })
export class AssureurRoutingResolveService implements Resolve<IStructure> {
  constructor(protected service: AssureurService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IStructure> | Observable<never> {
    const id = route.params['id'];
    const idAssureur = route.params['idAssureur'];
    if (idAssureur) {
      return this.service.findStructure(idAssureur).pipe(
        mergeMap((structure: HttpResponse<IStructure>) => {
          if (structure.body) {
            return of(structure.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    if (id) {
      return this.service.findStructure(id).pipe(
        mergeMap((structure: HttpResponse<IStructure>) => {
          if (structure.body) {
            return of(structure.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }

    return of(new Structure());
  }
}

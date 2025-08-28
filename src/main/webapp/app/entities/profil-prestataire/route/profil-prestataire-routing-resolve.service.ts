import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IProfilPrestataire, ProfilPrestataire } from '../profil-prestataire.model';
import { ProfilPrestataireService } from '../service/profil-prestataire.service';

@Injectable({ providedIn: 'root' })
export class ProfilPrestataireRoutingResolveService implements Resolve<IProfilPrestataire> {
  constructor(protected service: ProfilPrestataireService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IProfilPrestataire> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((profilPrestataire: HttpResponse<ProfilPrestataire>) => {
          if (profilPrestataire.body) {
            return of(profilPrestataire.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new ProfilPrestataire());
  }
}

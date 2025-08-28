import { Injectable, NgModule } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes, RouterModule, Router } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { EMPTY, Observable, of } from 'rxjs';
import { filter, map, mergeMap } from 'rxjs/operators';
import { ParrainageBeneficiaire } from './parrainage-beneficiaire.model';
import { ParrainageBeneficiaireService } from './parrainage-beneficiaire.service';
import { ParrainageBeneficiaireComponent } from './parrainage-beneficiaire.component';
import { ParrainageBeneficiaireDetailComponent } from './parrainage-beneficiaire-detail.component';
import { ParrainageBeneficiaireUpdateComponent } from './parrainage-beneficiaire-update.component';
import { ParrainageBeneficiaireDeletePopupComponent } from './parrainage-beneficiaire-delete-dialog.component';
import { IParrainageBeneficiaire } from './parrainage-beneficiaire.model';

@Injectable({ providedIn: 'root' })
export class ParrainageBeneficiaireResolve implements Resolve<IParrainageBeneficiaire> {
  constructor(private service: ParrainageBeneficiaireService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<IParrainageBeneficiaire> | Observable<never> {
    const id = route.params['id'];

    if (id) {
      return this.service.find(id).pipe(
        mergeMap((parrainage: HttpResponse<ParrainageBeneficiaire>) => {
          if (parrainage.body) {
            return of(parrainage.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new ParrainageBeneficiaire());
  }
}

export const parrainageBeneficiaireRoute: Routes = [
  {
    path: '',
    component: ParrainageBeneficiaireComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: ParrainageBeneficiaireDetailComponent,
    resolve: {
      parrainageBeneficiaire: ParrainageBeneficiaireResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'ParrainageBeneficiaires',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: ParrainageBeneficiaireUpdateComponent,
    resolve: {
      parrainageBeneficiaire: ParrainageBeneficiaireResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'ParrainageBeneficiaires',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: ParrainageBeneficiaireUpdateComponent,
    resolve: {
      parrainageBeneficiaire: ParrainageBeneficiaireResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'ParrainageBeneficiaires',
    },
    canActivate: [UserRouteAccessService],
  },
];

export const parrainageBeneficiairePopupRoute: Routes = [
  {
    path: ':id/delete',
    component: ParrainageBeneficiaireDeletePopupComponent,
    resolve: {
      parrainageBeneficiaire: ParrainageBeneficiaireResolve,
    },
    data: {
      authorities: ['ROLE_USER'],
      pageTitle: 'ParrainageBeneficiaires',
    },
    canActivate: [UserRouteAccessService],
    outlet: 'popup',
  },
];

@NgModule({
  imports: [RouterModule.forChild(parrainageBeneficiaireRoute), RouterModule.forChild(parrainageBeneficiairePopupRoute)],
  exports: [RouterModule],
})
export class ParrainBeneficiaireRoutingModule {}

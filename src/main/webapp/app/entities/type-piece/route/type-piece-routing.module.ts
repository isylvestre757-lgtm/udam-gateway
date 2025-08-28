import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { TypePieceComponent } from '../list/type-piece.component';
import { TypePieceDetailComponent } from '../detail/type-piece-detail.component';
import { TypePieceUpdateComponent } from '../update/type-piece-update.component';
import { TypePieceRoutingResolveService } from './type-piece-routing-resolve.service';

const typePieceRoute: Routes = [
  {
    path: '',
    component: TypePieceComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    component: TypePieceDetailComponent,
    resolve: {
      typePiece: TypePieceRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: TypePieceUpdateComponent,
    resolve: {
      typePiece: TypePieceRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: TypePieceUpdateComponent,
    resolve: {
      typePiece: TypePieceRoutingResolveService,
    },
    canActivate: [UserRouteAccessService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(typePieceRoute)],
  exports: [RouterModule],
})
export class TypePieceRoutingModule {}

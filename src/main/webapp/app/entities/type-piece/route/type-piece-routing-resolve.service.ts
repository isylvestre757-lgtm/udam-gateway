import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITypePiece, TypePiece } from '../type-piece.model';
import { TypePieceService } from '../service/type-piece.service';

@Injectable({ providedIn: 'root' })
export class TypePieceRoutingResolveService implements Resolve<ITypePiece> {
  constructor(protected service: TypePieceService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ITypePiece> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((typePiece: HttpResponse<TypePiece>) => {
          if (typePiece.body) {
            return of(typePiece.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new TypePiece());
  }
}

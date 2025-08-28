import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, Router } from '@angular/router';
import { Observable, of, EMPTY } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { ISchemaComptable, SchemaComptable } from './model/schema-comptable.model';
import { SchemaComptableService } from './schema-comptable.service';

@Injectable({ providedIn: 'root' })
export class SchemaComptableResolve implements Resolve<ISchemaComptable> {
  constructor(protected service: SchemaComptableService, protected router: Router) {}

  resolve(route: ActivatedRouteSnapshot): Observable<ISchemaComptable> | Observable<never> {
    const id = route.params['id'];
    if (id) {
      return this.service.find(id).pipe(
        mergeMap((schemaComptable: HttpResponse<SchemaComptable>) => {
          if (schemaComptable.body) {
            return of(schemaComptable.body);
          } else {
            this.router.navigate(['404']);
            return EMPTY;
          }
        })
      );
    }
    return of(new SchemaComptable());
  }
}

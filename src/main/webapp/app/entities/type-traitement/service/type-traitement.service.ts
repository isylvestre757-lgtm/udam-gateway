import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITypeTraitement, getTypeTraitementIdentifier } from '../type-traitement.model';

export type EntityResponseType = HttpResponse<ITypeTraitement>;
export type EntityArrayResponseType = HttpResponse<ITypeTraitement[]>;

@Injectable({ providedIn: 'root' })
export class TypeTraitementService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/type-traitements');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(typeTraitement: ITypeTraitement): Observable<EntityResponseType> {
    return this.http.post<ITypeTraitement>(this.resourceUrl, typeTraitement, { observe: 'response' });
  }

  update(typeTraitement: ITypeTraitement): Observable<EntityResponseType> {
    return this.http.put<ITypeTraitement>(`${this.resourceUrl}/${getTypeTraitementIdentifier(typeTraitement) as number}`, typeTraitement, {
      observe: 'response',
    });
  }

  partialUpdate(typeTraitement: ITypeTraitement): Observable<EntityResponseType> {
    return this.http.patch<ITypeTraitement>(
      `${this.resourceUrl}/${getTypeTraitementIdentifier(typeTraitement) as number}`,
      typeTraitement,
      { observe: 'response' }
    );
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ITypeTraitement>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypeTraitement[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTypeTraitementToCollectionIfMissing(
    typeTraitementCollection: ITypeTraitement[],
    ...typeTraitementsToCheck: (ITypeTraitement | null | undefined)[]
  ): ITypeTraitement[] {
    const typeTraitements: ITypeTraitement[] = typeTraitementsToCheck.filter(isPresent);
    if (typeTraitements.length > 0) {
      const typeTraitementCollectionIdentifiers = typeTraitementCollection.map(
        typeTraitementItem => getTypeTraitementIdentifier(typeTraitementItem)!
      );
      const typeTraitementsToAdd = typeTraitements.filter(typeTraitementItem => {
        const typeTraitementIdentifier = getTypeTraitementIdentifier(typeTraitementItem);
        if (typeTraitementIdentifier == null || typeTraitementCollectionIdentifiers.includes(typeTraitementIdentifier)) {
          return false;
        }
        typeTraitementCollectionIdentifiers.push(typeTraitementIdentifier);
        return true;
      });
      return [...typeTraitementsToAdd, ...typeTraitementCollection];
    }
    return typeTraitementCollection;
  }
}

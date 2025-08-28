import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IRelation, getRelationIdentifier } from '../relation.model';
import { SERVER_API_GESTUDAM_URL } from 'app/app.constants';

export type EntityResponseType = HttpResponse<IRelation>;
export type EntityArrayResponseType = HttpResponse<IRelation[]>;

@Injectable({ providedIn: 'root' })
export class RelationService {
  //public resourceUrl = this.applicationConfigService.getEndpointFor('api/relations');
  public resourceUrl = SERVER_API_GESTUDAM_URL + 'api/relations';

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(relation: IRelation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(relation);
    return this.http
      .post<IRelation>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(relation: IRelation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(relation);
    return this.http
      .put<IRelation>(`${this.resourceUrl}/${getRelationIdentifier(relation) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(relation: IRelation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(relation);
    return this.http
      .patch<IRelation>(`${this.resourceUrl}/${getRelationIdentifier(relation) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IRelation>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IRelation[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addRelationToCollectionIfMissing(relationCollection: IRelation[], ...relationsToCheck: (IRelation | null | undefined)[]): IRelation[] {
    const relations: IRelation[] = relationsToCheck.filter(isPresent);
    if (relations.length > 0) {
      const relationCollectionIdentifiers = relationCollection.map(relationItem => getRelationIdentifier(relationItem)!);
      const relationsToAdd = relations.filter(relationItem => {
        const relationIdentifier = getRelationIdentifier(relationItem);
        if (relationIdentifier == null || relationCollectionIdentifiers.includes(relationIdentifier)) {
          return false;
        }
        relationCollectionIdentifiers.push(relationIdentifier);
        return true;
      });
      return [...relationsToAdd, ...relationCollection];
    }
    return relationCollection;
  }

  protected convertDateFromClient(relation: IRelation): IRelation {
    return Object.assign({}, relation, {
      dateInsert: relation.dateInsert?.isValid() ? relation.dateInsert.toJSON() : undefined,
      dateUpdate: relation.dateUpdate?.isValid() ? relation.dateUpdate.toJSON() : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateInsert = res.body.dateInsert ? dayjs(res.body.dateInsert) : undefined;
      res.body.dateUpdate = res.body.dateUpdate ? dayjs(res.body.dateUpdate) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((relation: IRelation) => {
        relation.dateInsert = relation.dateInsert ? dayjs(relation.dateInsert) : undefined;
        relation.dateUpdate = relation.dateUpdate ? dayjs(relation.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

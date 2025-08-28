import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITraitementOrdonnance, getTraitementOrdonnanceIdentifier } from '../traitement-ordonnance.model';

export type EntityResponseType = HttpResponse<ITraitementOrdonnance>;
export type EntityArrayResponseType = HttpResponse<ITraitementOrdonnance[]>;

@Injectable({ providedIn: 'root' })
export class TraitementOrdonnanceService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/traitement-ordonnances');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(traitementOrdonnance: ITraitementOrdonnance): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(traitementOrdonnance);
    return this.http
      .post<ITraitementOrdonnance>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(traitementOrdonnance: ITraitementOrdonnance): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(traitementOrdonnance);
    return this.http
      .put<ITraitementOrdonnance>(`${this.resourceUrl}/${getTraitementOrdonnanceIdentifier(traitementOrdonnance) as number}`, copy, {
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(traitementOrdonnance: ITraitementOrdonnance): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(traitementOrdonnance);
    return this.http
      .patch<ITraitementOrdonnance>(`${this.resourceUrl}/${getTraitementOrdonnanceIdentifier(traitementOrdonnance) as number}`, copy, {
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ITraitementOrdonnance>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ITraitementOrdonnance[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTraitementOrdonnanceToCollectionIfMissing(
    traitementOrdonnanceCollection: ITraitementOrdonnance[],
    ...traitementOrdonnancesToCheck: (ITraitementOrdonnance | null | undefined)[]
  ): ITraitementOrdonnance[] {
    const traitementOrdonnances: ITraitementOrdonnance[] = traitementOrdonnancesToCheck.filter(isPresent);
    if (traitementOrdonnances.length > 0) {
      const traitementOrdonnanceCollectionIdentifiers = traitementOrdonnanceCollection.map(
        traitementOrdonnanceItem => getTraitementOrdonnanceIdentifier(traitementOrdonnanceItem)!
      );
      const traitementOrdonnancesToAdd = traitementOrdonnances.filter(traitementOrdonnanceItem => {
        const traitementOrdonnanceIdentifier = getTraitementOrdonnanceIdentifier(traitementOrdonnanceItem);
        if (traitementOrdonnanceIdentifier == null || traitementOrdonnanceCollectionIdentifiers.includes(traitementOrdonnanceIdentifier)) {
          return false;
        }
        traitementOrdonnanceCollectionIdentifiers.push(traitementOrdonnanceIdentifier);
        return true;
      });
      return [...traitementOrdonnancesToAdd, ...traitementOrdonnanceCollection];
    }
    return traitementOrdonnanceCollection;
  }

  protected convertDateFromClient(traitementOrdonnance: ITraitementOrdonnance): ITraitementOrdonnance {
    return Object.assign({}, traitementOrdonnance, {
      dateInsert: traitementOrdonnance.dateInsert?.isValid() ? traitementOrdonnance.dateInsert.toJSON() : undefined,
      dateUpdate: traitementOrdonnance.dateUpdate?.isValid() ? traitementOrdonnance.dateUpdate.toJSON() : undefined,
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
      res.body.forEach((traitementOrdonnance: ITraitementOrdonnance) => {
        traitementOrdonnance.dateInsert = traitementOrdonnance.dateInsert ? dayjs(traitementOrdonnance.dateInsert) : undefined;
        traitementOrdonnance.dateUpdate = traitementOrdonnance.dateUpdate ? dayjs(traitementOrdonnance.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

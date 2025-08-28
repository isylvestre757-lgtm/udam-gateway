import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITypeCotisation, getTypeCotisationIdentifier } from '../type-cotisation.model';

export type EntityResponseType = HttpResponse<ITypeCotisation>;
export type EntityArrayResponseType = HttpResponse<ITypeCotisation[]>;

@Injectable({ providedIn: 'root' })
export class TypeCotisationService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/type-cotisations');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(typeCotisation: ITypeCotisation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(typeCotisation);
    return this.http
      .post<ITypeCotisation>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(typeCotisation: ITypeCotisation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(typeCotisation);
    return this.http
      .put<ITypeCotisation>(`${this.resourceUrl}/${getTypeCotisationIdentifier(typeCotisation) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(typeCotisation: ITypeCotisation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(typeCotisation);
    return this.http
      .patch<ITypeCotisation>(`${this.resourceUrl}/${getTypeCotisationIdentifier(typeCotisation) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ITypeCotisation>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ITypeCotisation[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTypeCotisationToCollectionIfMissing(
    typeCotisationCollection: ITypeCotisation[],
    ...typeCotisationsToCheck: (ITypeCotisation | null | undefined)[]
  ): ITypeCotisation[] {
    const typeCotisations: ITypeCotisation[] = typeCotisationsToCheck.filter(isPresent);
    if (typeCotisations.length > 0) {
      const typeCotisationCollectionIdentifiers = typeCotisationCollection.map(
        typeCotisationItem => getTypeCotisationIdentifier(typeCotisationItem)!
      );
      const typeCotisationsToAdd = typeCotisations.filter(typeCotisationItem => {
        const typeCotisationIdentifier = getTypeCotisationIdentifier(typeCotisationItem);
        if (typeCotisationIdentifier == null || typeCotisationCollectionIdentifiers.includes(typeCotisationIdentifier)) {
          return false;
        }
        typeCotisationCollectionIdentifiers.push(typeCotisationIdentifier);
        return true;
      });
      return [...typeCotisationsToAdd, ...typeCotisationCollection];
    }
    return typeCotisationCollection;
  }

  protected convertDateFromClient(typeCotisation: ITypeCotisation): ITypeCotisation {
    return Object.assign({}, typeCotisation, {
      dateInsert: typeCotisation.dateInsert?.isValid() ? typeCotisation.dateInsert.toJSON() : undefined,
      dateUpdate: typeCotisation.dateUpdate?.isValid() ? typeCotisation.dateUpdate.toJSON() : undefined,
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
      res.body.forEach((typeCotisation: ITypeCotisation) => {
        typeCotisation.dateInsert = typeCotisation.dateInsert ? dayjs(typeCotisation.dateInsert) : undefined;
        typeCotisation.dateUpdate = typeCotisation.dateUpdate ? dayjs(typeCotisation.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

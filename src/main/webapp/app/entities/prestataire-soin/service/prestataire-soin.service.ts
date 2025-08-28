import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IPrestataireSoin, getPrestataireSoinIdentifier } from '../prestataire-soin.model';

export type EntityResponseType = HttpResponse<IPrestataireSoin>;
export type EntityArrayResponseType = HttpResponse<IPrestataireSoin[]>;

@Injectable({ providedIn: 'root' })
export class PrestataireSoinService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/prestataire-soins');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(prestataireSoin: IPrestataireSoin): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(prestataireSoin);
    return this.http
      .post<IPrestataireSoin>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(prestataireSoin: IPrestataireSoin): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(prestataireSoin);
    return this.http
      .put<IPrestataireSoin>(`${this.resourceUrl}/${getPrestataireSoinIdentifier(prestataireSoin) as number}`, copy, {
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(prestataireSoin: IPrestataireSoin): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(prestataireSoin);
    return this.http
      .patch<IPrestataireSoin>(`${this.resourceUrl}/${getPrestataireSoinIdentifier(prestataireSoin) as number}`, copy, {
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IPrestataireSoin>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IPrestataireSoin[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addPrestataireSoinToCollectionIfMissing(
    prestataireSoinCollection: IPrestataireSoin[],
    ...prestataireSoinsToCheck: (IPrestataireSoin | null | undefined)[]
  ): IPrestataireSoin[] {
    const prestataireSoins: IPrestataireSoin[] = prestataireSoinsToCheck.filter(isPresent);
    if (prestataireSoins.length > 0) {
      const prestataireSoinCollectionIdentifiers = prestataireSoinCollection.map(
        prestataireSoinItem => getPrestataireSoinIdentifier(prestataireSoinItem)!
      );
      const prestataireSoinsToAdd = prestataireSoins.filter(prestataireSoinItem => {
        const prestataireSoinIdentifier = getPrestataireSoinIdentifier(prestataireSoinItem);
        if (prestataireSoinIdentifier == null || prestataireSoinCollectionIdentifiers.includes(prestataireSoinIdentifier)) {
          return false;
        }
        prestataireSoinCollectionIdentifiers.push(prestataireSoinIdentifier);
        return true;
      });
      return [...prestataireSoinsToAdd, ...prestataireSoinCollection];
    }
    return prestataireSoinCollection;
  }

  protected convertDateFromClient(prestataireSoin: IPrestataireSoin): IPrestataireSoin {
    return Object.assign({}, prestataireSoin, {
      dateInsert: prestataireSoin.dateInsert?.isValid() ? prestataireSoin.dateInsert.toJSON() : undefined,
      dateUpdate: prestataireSoin.dateUpdate?.isValid() ? prestataireSoin.dateUpdate.toJSON() : undefined,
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
      res.body.forEach((prestataireSoin: IPrestataireSoin) => {
        prestataireSoin.dateInsert = prestataireSoin.dateInsert ? dayjs(prestataireSoin.dateInsert) : undefined;
        prestataireSoin.dateUpdate = prestataireSoin.dateUpdate ? dayjs(prestataireSoin.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

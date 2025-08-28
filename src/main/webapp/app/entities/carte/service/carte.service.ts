import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ICarte, getCarteIdentifier } from '../carte.model';

export type EntityResponseType = HttpResponse<ICarte>;
export type EntityArrayResponseType = HttpResponse<ICarte[]>;

@Injectable({ providedIn: 'root' })
export class CarteService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/cartes');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(carte: ICarte): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(carte);
    return this.http
      .post<ICarte>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(carte: ICarte): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(carte);
    return this.http
      .put<ICarte>(`${this.resourceUrl}/${getCarteIdentifier(carte) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(carte: ICarte): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(carte);
    return this.http
      .patch<ICarte>(`${this.resourceUrl}/${getCarteIdentifier(carte) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ICarte>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ICarte[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addCarteToCollectionIfMissing(carteCollection: ICarte[], ...cartesToCheck: (ICarte | null | undefined)[]): ICarte[] {
    const cartes: ICarte[] = cartesToCheck.filter(isPresent);
    if (cartes.length > 0) {
      const carteCollectionIdentifiers = carteCollection.map(carteItem => getCarteIdentifier(carteItem)!);
      const cartesToAdd = cartes.filter(carteItem => {
        const carteIdentifier = getCarteIdentifier(carteItem);
        if (carteIdentifier == null || carteCollectionIdentifiers.includes(carteIdentifier)) {
          return false;
        }
        carteCollectionIdentifiers.push(carteIdentifier);
        return true;
      });
      return [...cartesToAdd, ...carteCollection];
    }
    return carteCollection;
  }

  protected convertDateFromClient(carte: ICarte): ICarte {
    return Object.assign({}, carte, {
      dateCreation: carte.dateCreation?.isValid() ? carte.dateCreation.toJSON() : undefined,
      dateInsert: carte.dateInsert?.isValid() ? carte.dateInsert.toJSON() : undefined,
      dateUpdate: carte.dateUpdate?.isValid() ? carte.dateUpdate.toJSON() : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateCreation = res.body.dateCreation ? dayjs(res.body.dateCreation) : undefined;
      res.body.dateInsert = res.body.dateInsert ? dayjs(res.body.dateInsert) : undefined;
      res.body.dateUpdate = res.body.dateUpdate ? dayjs(res.body.dateUpdate) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((carte: ICarte) => {
        carte.dateCreation = carte.dateCreation ? dayjs(carte.dateCreation) : undefined;
        carte.dateInsert = carte.dateInsert ? dayjs(carte.dateInsert) : undefined;
        carte.dateUpdate = carte.dateUpdate ? dayjs(carte.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

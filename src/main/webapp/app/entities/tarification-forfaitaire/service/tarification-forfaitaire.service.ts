import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITarificationForfaitaire, getTarificationForfaitaireIdentifier } from '../tarification-forfaitaire.model';

export type EntityResponseType = HttpResponse<ITarificationForfaitaire>;
export type EntityArrayResponseType = HttpResponse<ITarificationForfaitaire[]>;

@Injectable({ providedIn: 'root' })
export class TarificationForfaitaireService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/tarification-forfaitaires');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(tarificationForfaitaire: ITarificationForfaitaire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(tarificationForfaitaire);
    return this.http
      .post<ITarificationForfaitaire>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(tarificationForfaitaire: ITarificationForfaitaire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(tarificationForfaitaire);
    return this.http
      .put<ITarificationForfaitaire>(
        `${this.resourceUrl}/${getTarificationForfaitaireIdentifier(tarificationForfaitaire) as number}`,
        copy,
        { observe: 'response' }
      )
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(tarificationForfaitaire: ITarificationForfaitaire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(tarificationForfaitaire);
    return this.http
      .patch<ITarificationForfaitaire>(
        `${this.resourceUrl}/${getTarificationForfaitaireIdentifier(tarificationForfaitaire) as number}`,
        copy,
        { observe: 'response' }
      )
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ITarificationForfaitaire>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ITarificationForfaitaire[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTarificationForfaitaireToCollectionIfMissing(
    tarificationForfaitaireCollection: ITarificationForfaitaire[],
    ...tarificationForfaitairesToCheck: (ITarificationForfaitaire | null | undefined)[]
  ): ITarificationForfaitaire[] {
    const tarificationForfaitaires: ITarificationForfaitaire[] = tarificationForfaitairesToCheck.filter(isPresent);
    if (tarificationForfaitaires.length > 0) {
      const tarificationForfaitaireCollectionIdentifiers = tarificationForfaitaireCollection.map(
        tarificationForfaitaireItem => getTarificationForfaitaireIdentifier(tarificationForfaitaireItem)!
      );
      const tarificationForfaitairesToAdd = tarificationForfaitaires.filter(tarificationForfaitaireItem => {
        const tarificationForfaitaireIdentifier = getTarificationForfaitaireIdentifier(tarificationForfaitaireItem);
        if (
          tarificationForfaitaireIdentifier == null ||
          tarificationForfaitaireCollectionIdentifiers.includes(tarificationForfaitaireIdentifier)
        ) {
          return false;
        }
        tarificationForfaitaireCollectionIdentifiers.push(tarificationForfaitaireIdentifier);
        return true;
      });
      return [...tarificationForfaitairesToAdd, ...tarificationForfaitaireCollection];
    }
    return tarificationForfaitaireCollection;
  }

  protected convertDateFromClient(tarificationForfaitaire: ITarificationForfaitaire): ITarificationForfaitaire {
    return Object.assign({}, tarificationForfaitaire, {
      dateInsert: tarificationForfaitaire.dateInsert?.isValid() ? tarificationForfaitaire.dateInsert.toJSON() : undefined,
      dateUpdate: tarificationForfaitaire.dateUpdate?.isValid() ? tarificationForfaitaire.dateUpdate.toJSON() : undefined,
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
      res.body.forEach((tarificationForfaitaire: ITarificationForfaitaire) => {
        tarificationForfaitaire.dateInsert = tarificationForfaitaire.dateInsert ? dayjs(tarificationForfaitaire.dateInsert) : undefined;
        tarificationForfaitaire.dateUpdate = tarificationForfaitaire.dateUpdate ? dayjs(tarificationForfaitaire.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IPharmacie, getPharmacieIdentifier } from '../pharmacie.model';

export type EntityResponseType = HttpResponse<IPharmacie>;
export type EntityArrayResponseType = HttpResponse<IPharmacie[]>;

@Injectable({ providedIn: 'root' })
export class PharmacieService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/pharmacies');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(pharmacie: IPharmacie): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(pharmacie);
    return this.http
      .post<IPharmacie>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(pharmacie: IPharmacie): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(pharmacie);
    return this.http
      .put<IPharmacie>(`${this.resourceUrl}/${getPharmacieIdentifier(pharmacie) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(pharmacie: IPharmacie): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(pharmacie);
    return this.http
      .patch<IPharmacie>(`${this.resourceUrl}/${getPharmacieIdentifier(pharmacie) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IPharmacie>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IPharmacie[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addPharmacieToCollectionIfMissing(
    pharmacieCollection: IPharmacie[],
    ...pharmaciesToCheck: (IPharmacie | null | undefined)[]
  ): IPharmacie[] {
    const pharmacies: IPharmacie[] = pharmaciesToCheck.filter(isPresent);
    if (pharmacies.length > 0) {
      const pharmacieCollectionIdentifiers = pharmacieCollection.map(pharmacieItem => getPharmacieIdentifier(pharmacieItem)!);
      const pharmaciesToAdd = pharmacies.filter(pharmacieItem => {
        const pharmacieIdentifier = getPharmacieIdentifier(pharmacieItem);
        if (pharmacieIdentifier == null || pharmacieCollectionIdentifiers.includes(pharmacieIdentifier)) {
          return false;
        }
        pharmacieCollectionIdentifiers.push(pharmacieIdentifier);
        return true;
      });
      return [...pharmaciesToAdd, ...pharmacieCollection];
    }
    return pharmacieCollection;
  }

  protected convertDateFromClient(pharmacie: IPharmacie): IPharmacie {
    return Object.assign({}, pharmacie, {
      dateInsert: pharmacie.dateInsert?.isValid() ? pharmacie.dateInsert.toJSON() : undefined,
      dateUpdate: pharmacie.dateUpdate?.isValid() ? pharmacie.dateUpdate.toJSON() : undefined,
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
      res.body.forEach((pharmacie: IPharmacie) => {
        pharmacie.dateInsert = pharmacie.dateInsert ? dayjs(pharmacie.dateInsert) : undefined;
        pharmacie.dateUpdate = pharmacie.dateUpdate ? dayjs(pharmacie.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

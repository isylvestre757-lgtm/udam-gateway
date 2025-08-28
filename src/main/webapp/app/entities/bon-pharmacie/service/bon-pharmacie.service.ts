import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IBonPharmacie, getBonPharmacieIdentifier } from '../bon-pharmacie.model';

export type EntityResponseType = HttpResponse<IBonPharmacie>;
export type EntityArrayResponseType = HttpResponse<IBonPharmacie[]>;

@Injectable({ providedIn: 'root' })
export class BonPharmacieService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/bon-pharmacies');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(bonPharmacie: IBonPharmacie): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(bonPharmacie);
    return this.http
      .post<IBonPharmacie>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(bonPharmacie: IBonPharmacie): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(bonPharmacie);
    return this.http
      .put<IBonPharmacie>(`${this.resourceUrl}/${getBonPharmacieIdentifier(bonPharmacie) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(bonPharmacie: IBonPharmacie): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(bonPharmacie);
    return this.http
      .patch<IBonPharmacie>(`${this.resourceUrl}/${getBonPharmacieIdentifier(bonPharmacie) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IBonPharmacie>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IBonPharmacie[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addBonPharmacieToCollectionIfMissing(
    bonPharmacieCollection: IBonPharmacie[],
    ...bonPharmaciesToCheck: (IBonPharmacie | null | undefined)[]
  ): IBonPharmacie[] {
    const bonPharmacies: IBonPharmacie[] = bonPharmaciesToCheck.filter(isPresent);
    if (bonPharmacies.length > 0) {
      const bonPharmacieCollectionIdentifiers = bonPharmacieCollection.map(
        bonPharmacieItem => getBonPharmacieIdentifier(bonPharmacieItem)!
      );
      const bonPharmaciesToAdd = bonPharmacies.filter(bonPharmacieItem => {
        const bonPharmacieIdentifier = getBonPharmacieIdentifier(bonPharmacieItem);
        if (bonPharmacieIdentifier == null || bonPharmacieCollectionIdentifiers.includes(bonPharmacieIdentifier)) {
          return false;
        }
        bonPharmacieCollectionIdentifiers.push(bonPharmacieIdentifier);
        return true;
      });
      return [...bonPharmaciesToAdd, ...bonPharmacieCollection];
    }
    return bonPharmacieCollection;
  }

  protected convertDateFromClient(bonPharmacie: IBonPharmacie): IBonPharmacie {
    return Object.assign({}, bonPharmacie, {
      dateInsert: bonPharmacie.dateInsert?.isValid() ? bonPharmacie.dateInsert.toJSON() : undefined,
      dateUpdate: bonPharmacie.dateUpdate?.isValid() ? bonPharmacie.dateUpdate.toJSON() : undefined,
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
      res.body.forEach((bonPharmacie: IBonPharmacie) => {
        bonPharmacie.dateInsert = bonPharmacie.dateInsert ? dayjs(bonPharmacie.dateInsert) : undefined;
        bonPharmacie.dateUpdate = bonPharmacie.dateUpdate ? dayjs(bonPharmacie.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { DATE_FORMAT } from 'app/config/input.constants';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ICouponGarantie, getCouponGarantieIdentifier } from '../coupon-garantie.model';

export type EntityResponseType = HttpResponse<ICouponGarantie>;
export type EntityArrayResponseType = HttpResponse<ICouponGarantie[]>;

@Injectable({ providedIn: 'root' })
export class CouponGarantieService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/coupon-garanties');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(couponGarantie: ICouponGarantie): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(couponGarantie);
    return this.http
      .post<ICouponGarantie>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(couponGarantie: ICouponGarantie): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(couponGarantie);
    return this.http
      .put<ICouponGarantie>(`${this.resourceUrl}/${getCouponGarantieIdentifier(couponGarantie) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(couponGarantie: ICouponGarantie): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(couponGarantie);
    return this.http
      .patch<ICouponGarantie>(`${this.resourceUrl}/${getCouponGarantieIdentifier(couponGarantie) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ICouponGarantie>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ICouponGarantie[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addCouponGarantieToCollectionIfMissing(
    couponGarantieCollection: ICouponGarantie[],
    ...couponGarantiesToCheck: (ICouponGarantie | null | undefined)[]
  ): ICouponGarantie[] {
    const couponGaranties: ICouponGarantie[] = couponGarantiesToCheck.filter(isPresent);
    if (couponGaranties.length > 0) {
      const couponGarantieCollectionIdentifiers = couponGarantieCollection.map(
        couponGarantieItem => getCouponGarantieIdentifier(couponGarantieItem)!
      );
      const couponGarantiesToAdd = couponGaranties.filter(couponGarantieItem => {
        const couponGarantieIdentifier = getCouponGarantieIdentifier(couponGarantieItem);
        if (couponGarantieIdentifier == null || couponGarantieCollectionIdentifiers.includes(couponGarantieIdentifier)) {
          return false;
        }
        couponGarantieCollectionIdentifiers.push(couponGarantieIdentifier);
        return true;
      });
      return [...couponGarantiesToAdd, ...couponGarantieCollection];
    }
    return couponGarantieCollection;
  }

  protected convertDateFromClient(couponGarantie: ICouponGarantie): ICouponGarantie {
    return Object.assign({}, couponGarantie, {
      dateDebut: couponGarantie.dateDebut?.isValid() ? couponGarantie.dateDebut.format(DATE_FORMAT) : undefined,
      dateFin: couponGarantie.dateFin?.isValid() ? couponGarantie.dateFin.format(DATE_FORMAT) : undefined,
      dateInsert: couponGarantie.dateInsert?.isValid() ? couponGarantie.dateInsert.toJSON() : undefined,
      dateUpdate: couponGarantie.dateUpdate?.isValid() ? couponGarantie.dateUpdate.toJSON() : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateDebut = res.body.dateDebut ? dayjs(res.body.dateDebut) : undefined;
      res.body.dateFin = res.body.dateFin ? dayjs(res.body.dateFin) : undefined;
      res.body.dateInsert = res.body.dateInsert ? dayjs(res.body.dateInsert) : undefined;
      res.body.dateUpdate = res.body.dateUpdate ? dayjs(res.body.dateUpdate) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((couponGarantie: ICouponGarantie) => {
        couponGarantie.dateDebut = couponGarantie.dateDebut ? dayjs(couponGarantie.dateDebut) : undefined;
        couponGarantie.dateFin = couponGarantie.dateFin ? dayjs(couponGarantie.dateFin) : undefined;
        couponGarantie.dateInsert = couponGarantie.dateInsert ? dayjs(couponGarantie.dateInsert) : undefined;
        couponGarantie.dateUpdate = couponGarantie.dateUpdate ? dayjs(couponGarantie.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

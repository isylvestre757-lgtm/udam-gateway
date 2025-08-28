import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITransfert, getTransfertIdentifier } from '../transfert.model';
export type EntityResponseType = HttpResponse<ITransfert>;
export type EntityArrayResponseType = HttpResponse<ITransfert[]>;

@Injectable({ providedIn: 'root' })
export class TransfertService {
  // public resourceUrl = this.applicationConfigService.getEndpointFor('api/transferts');

  // public resourceUrl = SERVER_API_GESTUDAM_URL + 'api/transferts';
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/transferts');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(transfert: ITransfert): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(transfert);
    return this.http
      .post<ITransfert>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(transfert: ITransfert): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(transfert);
    return this.http
      .put<ITransfert>(`${this.resourceUrl}/${getTransfertIdentifier(transfert) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(transfert: ITransfert): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(transfert);
    return this.http
      .patch<ITransfert>(`${this.resourceUrl}/${getTransfertIdentifier(transfert) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<ITransfert>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<ITransfert[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTransfertToCollectionIfMissing(
    transfertCollection: ITransfert[],
    ...transfertsToCheck: (ITransfert | null | undefined)[]
  ): ITransfert[] {
    const transferts: ITransfert[] = transfertsToCheck.filter(isPresent);
    if (transferts.length > 0) {
      const transfertCollectionIdentifiers = transfertCollection.map(transfertItem => getTransfertIdentifier(transfertItem)!);
      const transfertsToAdd = transferts.filter(transfertItem => {
        const transfertIdentifier = getTransfertIdentifier(transfertItem);
        if (transfertIdentifier == null || transfertCollectionIdentifiers.includes(transfertIdentifier)) {
          return false;
        }
        transfertCollectionIdentifiers.push(transfertIdentifier);
        return true;
      });
      return [...transfertsToAdd, ...transfertCollection];
    }
    return transfertCollection;
  }

  protected convertDateFromClient(transfert: ITransfert): ITransfert {
    return Object.assign({}, transfert, {
      dateTransfert: transfert.dateTransfert?.isValid() ? transfert.dateTransfert.toJSON() : undefined,
      dateInsert: transfert.dateInsert?.isValid() ? transfert.dateInsert.toJSON() : undefined,
      dateUpdate: transfert.dateUpdate?.isValid() ? transfert.dateUpdate.toJSON() : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateTransfert = res.body.dateTransfert ? dayjs(res.body.dateTransfert) : undefined;
      res.body.dateInsert = res.body.dateInsert ? dayjs(res.body.dateInsert) : undefined;
      res.body.dateUpdate = res.body.dateUpdate ? dayjs(res.body.dateUpdate) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((transfert: ITransfert) => {
        transfert.dateTransfert = transfert.dateTransfert ? dayjs(transfert.dateTransfert) : undefined;
        transfert.dateInsert = transfert.dateInsert ? dayjs(transfert.dateInsert) : undefined;
        transfert.dateUpdate = transfert.dateUpdate ? dayjs(transfert.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

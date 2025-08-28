import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IDetailVisite, getDetailVisiteIdentifier } from '../detail-visite.model';

export type EntityResponseType = HttpResponse<IDetailVisite>;
export type EntityArrayResponseType = HttpResponse<IDetailVisite[]>;

@Injectable({ providedIn: 'root' })
export class DetailVisiteService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/detail-visites');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(detailVisite: IDetailVisite): Observable<EntityResponseType> {
    return this.http.post<IDetailVisite>(this.resourceUrl, detailVisite, { observe: 'response' });
  }

  update(detailVisite: IDetailVisite): Observable<EntityResponseType> {
    return this.http.put<IDetailVisite>(`${this.resourceUrl}/${getDetailVisiteIdentifier(detailVisite) as number}`, detailVisite, {
      observe: 'response',
    });
  }

  partialUpdate(detailVisite: IDetailVisite): Observable<EntityResponseType> {
    return this.http.patch<IDetailVisite>(`${this.resourceUrl}/${getDetailVisiteIdentifier(detailVisite) as number}`, detailVisite, {
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IDetailVisite>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IDetailVisite[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addDetailVisiteToCollectionIfMissing(
    detailVisiteCollection: IDetailVisite[],
    ...detailVisitesToCheck: (IDetailVisite | null | undefined)[]
  ): IDetailVisite[] {
    const detailVisites: IDetailVisite[] = detailVisitesToCheck.filter(isPresent);
    if (detailVisites.length > 0) {
      const detailVisiteCollectionIdentifiers = detailVisiteCollection.map(
        detailVisiteItem => getDetailVisiteIdentifier(detailVisiteItem)!
      );
      const detailVisitesToAdd = detailVisites.filter(detailVisiteItem => {
        const detailVisiteIdentifier = getDetailVisiteIdentifier(detailVisiteItem);
        if (detailVisiteIdentifier == null || detailVisiteCollectionIdentifiers.includes(detailVisiteIdentifier)) {
          return false;
        }
        detailVisiteCollectionIdentifiers.push(detailVisiteIdentifier);
        return true;
      });
      return [...detailVisitesToAdd, ...detailVisiteCollection];
    }
    return detailVisiteCollection;
  }
}

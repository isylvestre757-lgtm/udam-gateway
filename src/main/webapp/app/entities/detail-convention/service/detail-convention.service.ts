import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IDetailConvention, getDetailConventionIdentifier } from '../detail-convention.model';

export type EntityResponseType = HttpResponse<IDetailConvention>;
export type EntityArrayResponseType = HttpResponse<IDetailConvention[]>;

@Injectable({ providedIn: 'root' })
export class DetailConventionService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/detail-conventions');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(detailConvention: IDetailConvention): Observable<EntityResponseType> {
    return this.http.post<IDetailConvention>(this.resourceUrl, detailConvention, { observe: 'response' });
  }

  update(detailConvention: IDetailConvention): Observable<EntityResponseType> {
    return this.http.put<IDetailConvention>(
      `${this.resourceUrl}/${getDetailConventionIdentifier(detailConvention) as number}`,
      detailConvention,
      { observe: 'response' }
    );
  }

  partialUpdate(detailConvention: IDetailConvention): Observable<EntityResponseType> {
    return this.http.patch<IDetailConvention>(
      `${this.resourceUrl}/${getDetailConventionIdentifier(detailConvention) as number}`,
      detailConvention,
      { observe: 'response' }
    );
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IDetailConvention>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IDetailConvention[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addDetailConventionToCollectionIfMissing(
    detailConventionCollection: IDetailConvention[],
    ...detailConventionsToCheck: (IDetailConvention | null | undefined)[]
  ): IDetailConvention[] {
    const detailConventions: IDetailConvention[] = detailConventionsToCheck.filter(isPresent);
    if (detailConventions.length > 0) {
      const detailConventionCollectionIdentifiers = detailConventionCollection.map(
        detailConventionItem => getDetailConventionIdentifier(detailConventionItem)!
      );
      const detailConventionsToAdd = detailConventions.filter(detailConventionItem => {
        const detailConventionIdentifier = getDetailConventionIdentifier(detailConventionItem);
        if (detailConventionIdentifier == null || detailConventionCollectionIdentifiers.includes(detailConventionIdentifier)) {
          return false;
        }
        detailConventionCollectionIdentifiers.push(detailConventionIdentifier);
        return true;
      });
      return [...detailConventionsToAdd, ...detailConventionCollection];
    }
    return detailConventionCollection;
  }
}

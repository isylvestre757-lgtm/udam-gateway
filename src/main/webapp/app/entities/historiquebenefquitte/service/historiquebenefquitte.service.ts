import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IHistoriquebenefquitte, getHistoriquebenefquitteIdentifier } from '../historiquebenefquitte.model';
import { IHistorique } from 'app/entities/historique/historique.model';
import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';

export type EntityResponseType = HttpResponse<IHistoriquebenefquitte>;
export type EntityArrayResponseType = HttpResponse<IHistoriquebenefquitte[]>;

@Injectable({ providedIn: 'root' })
export class HistoriquebenefquitteService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires');
  public resourceUrlEtat = this.applicationConfigService.getEndpointForBackendGestudam('api/beneficiaires/etat');
  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(historiquebenefquitte: IHistoriquebenefquitte): Observable<EntityResponseType> {
    return this.http.post<IHistoriquebenefquitte>(this.resourceUrl, historiquebenefquitte, { observe: 'response' });
  }

  update(historiquebenefquitte: IHistoriquebenefquitte): Observable<EntityResponseType> {
    return this.http.put<IHistoriquebenefquitte>(
      `${this.resourceUrl}/${getHistoriquebenefquitteIdentifier(historiquebenefquitte) as number}`,
      historiquebenefquitte,
      { observe: 'response' }
    );
  }

  partialUpdate(historiquebenefquitte: IHistoriquebenefquitte): Observable<EntityResponseType> {
    return this.http.patch<IHistoriquebenefquitte>(
      `${this.resourceUrl}/${getHistoriquebenefquitteIdentifier(historiquebenefquitte) as number}`,
      historiquebenefquitte,
      { observe: 'response' }
    );
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IBeneficiaire>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IHistorique[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  querySuspend(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IBeneficiaire[]>(this.resourceUrlEtat, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addHistoriquebenefquitteToCollectionIfMissing(
    historiquebenefquitteCollection: IHistoriquebenefquitte[],
    ...historiquebenefquittesToCheck: (IHistoriquebenefquitte | null | undefined)[]
  ): IHistoriquebenefquitte[] {
    const historiquebenefquittes: IHistoriquebenefquitte[] = historiquebenefquittesToCheck.filter(isPresent);
    if (historiquebenefquittes.length > 0) {
      const historiquebenefquitteCollectionIdentifiers = historiquebenefquitteCollection.map(
        historiquebenefquitteItem => getHistoriquebenefquitteIdentifier(historiquebenefquitteItem)!
      );
      const historiquebenefquittesToAdd = historiquebenefquittes.filter(historiquebenefquitteItem => {
        const historiquebenefquitteIdentifier = getHistoriquebenefquitteIdentifier(historiquebenefquitteItem);
        if (
          historiquebenefquitteIdentifier == null ||
          historiquebenefquitteCollectionIdentifiers.includes(historiquebenefquitteIdentifier)
        ) {
          return false;
        }
        historiquebenefquitteCollectionIdentifiers.push(historiquebenefquitteIdentifier);
        return true;
      });
      return [...historiquebenefquittesToAdd, ...historiquebenefquitteCollection];
    }
    return historiquebenefquitteCollection;
  }
}

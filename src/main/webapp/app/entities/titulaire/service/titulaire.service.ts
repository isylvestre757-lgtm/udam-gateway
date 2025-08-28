import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITitulaire, getTitulaireIdentifier } from '../titulaire.model';
import { SERVER_API_GESTUDAM_URL } from 'app/app.constants';

export type EntityResponseType = HttpResponse<ITitulaire>;
export type EntityArrayResponseType = HttpResponse<ITitulaire[]>;

@Injectable({ providedIn: 'root' })
export class TitulaireService {
  //  public resourceUrl = this.applicationConfigService.getEndpointFor('api/titulaires');
  public resourceUrl = SERVER_API_GESTUDAM_URL + 'api/titulaires';

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(titulaire: ITitulaire): Observable<EntityResponseType> {
    return this.http.post<ITitulaire>(this.resourceUrl, titulaire, { observe: 'response' });
  }

  update(titulaire: ITitulaire): Observable<EntityResponseType> {
    return this.http.put<ITitulaire>(`${this.resourceUrl}/${getTitulaireIdentifier(titulaire) as number}`, titulaire, {
      observe: 'response',
    });
  }

  partialUpdate(titulaire: ITitulaire): Observable<EntityResponseType> {
    return this.http.patch<ITitulaire>(`${this.resourceUrl}/${getTitulaireIdentifier(titulaire) as number}`, titulaire, {
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ITitulaire>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITitulaire[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addTitulaireToCollectionIfMissing(
    titulaireCollection: ITitulaire[],
    ...titulairesToCheck: (ITitulaire | null | undefined)[]
  ): ITitulaire[] {
    const titulaires: ITitulaire[] = titulairesToCheck.filter(isPresent);
    if (titulaires.length > 0) {
      const titulaireCollectionIdentifiers = titulaireCollection.map(titulaireItem => getTitulaireIdentifier(titulaireItem)!);
      const titulairesToAdd = titulaires.filter(titulaireItem => {
        const titulaireIdentifier = getTitulaireIdentifier(titulaireItem);
        if (titulaireIdentifier == null || titulaireCollectionIdentifiers.includes(titulaireIdentifier)) {
          return false;
        }
        titulaireCollectionIdentifiers.push(titulaireIdentifier);
        return true;
      });
      return [...titulairesToAdd, ...titulaireCollection];
    }
    return titulaireCollection;
  }
}

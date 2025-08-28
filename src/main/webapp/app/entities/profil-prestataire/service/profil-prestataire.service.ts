import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IProfilPrestataire, getProfilPrestataireIdentifier } from '../profil-prestataire.model';

export type EntityResponseType = HttpResponse<IProfilPrestataire>;
export type EntityArrayResponseType = HttpResponse<IProfilPrestataire[]>;

@Injectable({ providedIn: 'root' })
export class ProfilPrestataireService {
  public resourceUrl = this.applicationConfigService.getEndpointFor('api/profil-prestataires');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(profilPrestataire: IProfilPrestataire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(profilPrestataire);
    return this.http
      .post<IProfilPrestataire>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(profilPrestataire: IProfilPrestataire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(profilPrestataire);
    return this.http
      .put<IProfilPrestataire>(`${this.resourceUrl}/${getProfilPrestataireIdentifier(profilPrestataire) as number}`, copy, {
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(profilPrestataire: IProfilPrestataire): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(profilPrestataire);
    return this.http
      .patch<IProfilPrestataire>(`${this.resourceUrl}/${getProfilPrestataireIdentifier(profilPrestataire) as number}`, copy, {
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IProfilPrestataire>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IProfilPrestataire[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addProfilPrestataireToCollectionIfMissing(
    profilPrestataireCollection: IProfilPrestataire[],
    ...profilPrestatairesToCheck: (IProfilPrestataire | null | undefined)[]
  ): IProfilPrestataire[] {
    const profilPrestataires: IProfilPrestataire[] = profilPrestatairesToCheck.filter(isPresent);
    if (profilPrestataires.length > 0) {
      const profilPrestataireCollectionIdentifiers = profilPrestataireCollection.map(
        profilPrestataireItem => getProfilPrestataireIdentifier(profilPrestataireItem)!
      );
      const profilPrestatairesToAdd = profilPrestataires.filter(profilPrestataireItem => {
        const profilPrestataireIdentifier = getProfilPrestataireIdentifier(profilPrestataireItem);
        if (profilPrestataireIdentifier == null || profilPrestataireCollectionIdentifiers.includes(profilPrestataireIdentifier)) {
          return false;
        }
        profilPrestataireCollectionIdentifiers.push(profilPrestataireIdentifier);
        return true;
      });
      return [...profilPrestatairesToAdd, ...profilPrestataireCollection];
    }
    return profilPrestataireCollection;
  }

  protected convertDateFromClient(profilPrestataire: IProfilPrestataire): IProfilPrestataire {
    return Object.assign({}, profilPrestataire, {
      dateInsert: profilPrestataire.dateInsert?.isValid() ? profilPrestataire.dateInsert.toJSON() : undefined,
      dateUpdate: profilPrestataire.dateUpdate?.isValid() ? profilPrestataire.dateUpdate.toJSON() : undefined,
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
      res.body.forEach((profilPrestataire: IProfilPrestataire) => {
        profilPrestataire.dateInsert = profilPrestataire.dateInsert ? dayjs(profilPrestataire.dateInsert) : undefined;
        profilPrestataire.dateUpdate = profilPrestataire.dateUpdate ? dayjs(profilPrestataire.dateUpdate) : undefined;
      });
    }
    return res;
  }
}

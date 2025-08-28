import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { DATE_FORMAT } from 'app/config/input.constants';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IHistorique, getHistoriqueIdentifier } from '../historique.model';

export type EntityResponseType = HttpResponse<IHistorique>;
export type EntityArrayResponseType = HttpResponse<IHistorique[]>;

@Injectable({ providedIn: 'root' })
export class HistoriqueService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendGestudam('api/historiques');

  constructor(protected http: HttpClient, private applicationConfigService: ApplicationConfigService) {}

  create(historique: IHistorique): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(historique);
    return this.http
      .post<IHistorique>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(historique: IHistorique): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(historique);
    return this.http
      .put<IHistorique>(`${this.resourceUrl}/${getHistoriqueIdentifier(historique) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(historique: IHistorique): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(historique);
    return this.http
      .patch<IHistorique>(`${this.resourceUrl}/${getHistoriqueIdentifier(historique) as number}`, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IHistorique>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  findBeneficiaireById(beneficiaireId: number): Observable<EntityResponseType> {
    return this.http
      .get<IHistorique>(`${this.resourceUrl}/beneficiaire?beneficiaireId=${beneficiaireId}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IHistorique[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addHistoriqueToCollectionIfMissing(
    historiqueCollection: IHistorique[],
    ...historiquesToCheck: (IHistorique | null | undefined)[]
  ): IHistorique[] {
    const historiques: IHistorique[] = historiquesToCheck.filter(isPresent);
    if (historiques.length > 0) {
      const historiqueCollectionIdentifiers = historiqueCollection.map(historiqueItem => getHistoriqueIdentifier(historiqueItem)!);
      const historiquesToAdd = historiques.filter(historiqueItem => {
        const historiqueIdentifier = getHistoriqueIdentifier(historiqueItem);
        if (historiqueIdentifier == null || historiqueCollectionIdentifiers.includes(historiqueIdentifier)) {
          return false;
        }
        historiqueCollectionIdentifiers.push(historiqueIdentifier);
        return true;
      });
      return [...historiquesToAdd, ...historiqueCollection];
    }
    return historiqueCollection;
  }

  protected convertDateFromClient(historique: IHistorique): IHistorique {
    return Object.assign({}, historique, {
      dateAjout: historique.dateAjout?.isValid() ? historique.dateAjout.toJSON() : undefined,
      dateDebutC: historique.dateDebutC?.isValid() ? historique.dateDebutC.format(DATE_FORMAT) : undefined,
      dateFinC: historique.dateFinC?.isValid() ? historique.dateFinC.format(DATE_FORMAT) : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateAjout = res.body.dateAjout ? dayjs(res.body.dateAjout) : undefined;
      res.body.dateDebutC = res.body.dateDebutC ? dayjs(res.body.dateDebutC) : undefined;
      res.body.dateFinC = res.body.dateFinC ? dayjs(res.body.dateFinC) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((historique: IHistorique) => {
        historique.dateAjout = historique.dateAjout ? dayjs(historique.dateAjout) : undefined;
        historique.dateDebutC = historique.dateDebutC ? dayjs(historique.dateDebutC) : undefined;
        historique.dateFinC = historique.dateFinC ? dayjs(historique.dateFinC) : undefined;
      });
    }
    return res;
  }
}

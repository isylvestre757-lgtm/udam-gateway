import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import * as dayjs from 'dayjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IAccountCotisation, getAccountCotisationIdentifier } from '../account-cotisation.model';
import { SERVER_API_GESTUDAM_URL } from 'app/app.constants';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IGroupeAcompte } from 'app/shared/model/groupe-acompte.model';
import { IGroupe } from 'app/entities/groupe/groupe.model';
import { IAdhesionAcompte } from 'app/shared/model/adhesion-acompte.model';
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';

export type EntityResponseType = HttpResponse<IAccountCotisation>;
export type EntityArrayResponseType = HttpResponse<IAccountCotisation[]>;
type EntityResponseType2 = HttpResponse<IGroupe>;
type EntityResponseType3 = HttpResponse<IAdhesion>;

@Injectable({ providedIn: 'root' })
export class AccountCotisationService {
  public resourceUrlCreate = SERVER_API_GESTUDAM_URL + 'api/account-cotisations/create';
  public resourceUrlCancel = SERVER_API_GESTUDAM_URL + 'api/account-cotisations/cancel';
  public resourceUrl = SERVER_API_GESTUDAM_URL + 'api/account-cotisations';

  private header: HttpHeaders;

  constructor(
    protected http: HttpClient,
    private applicationConfigService: ApplicationConfigService,
    private authServerProvider: AuthServerProvider
  ) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(accountCotisation: IAccountCotisation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(accountCotisation);
    return this.http
      .post<IAccountCotisation>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }
  createAcompte(groupeAcompte: IGroupeAcompte): Observable<EntityResponseType2> {
    return this.http
      .post<IGroupe>(this.resourceUrlCreate, groupeAcompte, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType2) => this.convertDateFromServer(res)));
  }

  cancelAcompte(groupe: IGroupe): Observable<EntityResponseType2> {
    return this.http
      .put<IGroupe>(this.resourceUrlCancel, groupe, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType2) => this.convertDateFromServer(res)));
  }

  createAcompteAdhesion(adhesionAcompte: IAdhesionAcompte): Observable<EntityResponseType3> {
    return this.http
      .post<IAdhesion>(this.resourceUrlCreate, adhesionAcompte, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType3) => this.convertDateFromServer(res)));
  }

  cancelAcompteAdhesion(adhesion: IAdhesion): Observable<EntityResponseType3> {
    return this.http
      .put<IAdhesion>(this.resourceUrlCancel, adhesion, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType3) => this.convertDateFromServer(res)));
  }

  update(accountCotisation: IAccountCotisation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(accountCotisation);
    return this.http
      .put<IAccountCotisation>(`${this.resourceUrl}/${getAccountCotisationIdentifier(accountCotisation) as number}`, copy, {
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(accountCotisation: IAccountCotisation): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(accountCotisation);
    return this.http
      .patch<IAccountCotisation>(`${this.resourceUrl}/${getAccountCotisationIdentifier(accountCotisation) as number}`, copy, {
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IAccountCotisation>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IAccountCotisation[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  addAccountCotisationToCollectionIfMissing(
    accountCotisationCollection: IAccountCotisation[],
    ...accountCotisationsToCheck: (IAccountCotisation | null | undefined)[]
  ): IAccountCotisation[] {
    const accountCotisations: IAccountCotisation[] = accountCotisationsToCheck.filter(isPresent);
    if (accountCotisations.length > 0) {
      const accountCotisationCollectionIdentifiers = accountCotisationCollection.map(
        accountCotisationItem => getAccountCotisationIdentifier(accountCotisationItem)!
      );
      const accountCotisationsToAdd = accountCotisations.filter(accountCotisationItem => {
        const accountCotisationIdentifier = getAccountCotisationIdentifier(accountCotisationItem);
        if (accountCotisationIdentifier == null || accountCotisationCollectionIdentifiers.includes(accountCotisationIdentifier)) {
          return false;
        }
        accountCotisationCollectionIdentifiers.push(accountCotisationIdentifier);
        return true;
      });
      return [...accountCotisationsToAdd, ...accountCotisationCollection];
    }
    return accountCotisationCollection;
  }

  protected convertDateFromClient(accountCotisation: IAccountCotisation): IAccountCotisation {
    return Object.assign({}, accountCotisation, {
      dateEnregistrement: accountCotisation.dateEnregistrement?.isValid() ? accountCotisation.dateEnregistrement.toJSON() : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateEnregistrement = res.body.dateEnregistrement ? dayjs(res.body.dateEnregistrement) : undefined;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((accountCotisation: IAccountCotisation) => {
        accountCotisation.dateEnregistrement = accountCotisation.dateEnregistrement
          ? dayjs(accountCotisation.dateEnregistrement)
          : undefined;
      });
    }
    return res;
  }
}

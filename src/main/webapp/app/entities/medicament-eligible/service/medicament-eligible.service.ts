import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IMedicamentEligible, getMedicamentEligibleIdentifier } from '../medicament-eligible.model';
import { IMedicament } from 'app/shared/model/medicament.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IInfosMedicamentEligible } from 'app/shared/model/infos-medicament-eligible';
import { DATE_FORMAT } from 'app/config/input.constants';
import { map } from 'rxjs/operators';
import { IStructure } from 'app/shared/model/structure.model';

export type EntityResponseType = HttpResponse<IMedicamentEligible>;
export type EntityArrayResponseType = HttpResponse<IMedicamentEligible[]>;

@Injectable({ providedIn: 'root' })
export class MedicamentEligibleService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendAdmin('api/medicament-eligibles');
  public resourceUrlMedicaments = this.applicationConfigService.getEndpointForBackendAdmin('api/medicaments');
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
  /*create(medicamentEligible: IMedicamentEligible): Observable<EntityResponseType> {
    return this.http.post<IMedicamentEligible>(this.resourceUrl, medicamentEligible, { observe: 'response' });
  }*/

  create(medicamentEligible: IInfosMedicamentEligible): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(medicamentEligible);
    return this.http
      .post<IMedicamentEligible>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(medicamentEligible: IMedicamentEligible): Observable<EntityResponseType> {
    return this.http.put<IMedicamentEligible>(
      `${this.resourceUrl}/${getMedicamentEligibleIdentifier(medicamentEligible) as number}`,
      medicamentEligible,
      { headers: this.header, observe: 'response' }
    );
  }

  findMedicamentByID(idMedicament: number): Observable<EntityResponseType> {
    return this.http
      .get<IMedicament>(`${this.resourceUrlMedicaments}/${idMedicament}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  partialUpdate(medicamentEligible: IMedicamentEligible): Observable<EntityResponseType> {
    return this.http.patch<IMedicamentEligible>(
      `${this.resourceUrl}/${getMedicamentEligibleIdentifier(medicamentEligible) as number}`,
      medicamentEligible,
      { observe: 'response' }
    );
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IMedicamentEligible>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IMedicamentEligible[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
  }

  queryMedicaments(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IMedicament[]>(this.resourceUrlMedicaments, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  addMedicamentEligibleToCollectionIfMissing(
    medicamentEligibleCollection: IMedicamentEligible[],
    ...medicamentEligiblesToCheck: (IMedicamentEligible | null | undefined)[]
  ): IMedicamentEligible[] {
    const medicamentEligibles: IMedicamentEligible[] = medicamentEligiblesToCheck.filter(isPresent);
    if (medicamentEligibles.length > 0) {
      const medicamentEligibleCollectionIdentifiers = medicamentEligibleCollection.map(
        medicamentEligibleItem => getMedicamentEligibleIdentifier(medicamentEligibleItem)!
      );
      const medicamentEligiblesToAdd = medicamentEligibles.filter(medicamentEligibleItem => {
        const medicamentEligibleIdentifier = getMedicamentEligibleIdentifier(medicamentEligibleItem);
        if (medicamentEligibleIdentifier == null || medicamentEligibleCollectionIdentifiers.includes(medicamentEligibleIdentifier)) {
          return false;
        }
        medicamentEligibleCollectionIdentifiers.push(medicamentEligibleIdentifier);
        return true;
      });
      return [...medicamentEligiblesToAdd, ...medicamentEligibleCollection];
    }
    return medicamentEligibleCollection;
  }

  protected convertDateFromClient(medicamentEligible: IMedicamentEligible): IMedicamentEligible {
    return Object.assign({}, medicamentEligible, {
      // dateEnregistrement: paquetSoin.dateEnregistrement?.isValid() ? paquetSoin.dateEnregistrement.format(DATE_FORMAT) : undefined,
      // dateInsert: medicamentEligible.dateInsert?.isValid() ? medicamentEligible.dateInsert.format(DATE_FORMAT) : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      // res.body.dateEnregistrement = res.body.dateEnregistrement ? dayjs(res.body.dateEnregistrement) : undefined;
      //  res.body.dateInsert = res.body.dateInsert ? dayjs(res.body.dateInsert) : undefined;
    }
    return res;
  }
}

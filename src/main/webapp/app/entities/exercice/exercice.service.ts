import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { SERVER_API_URL, SERVER_API_FINANCE_URL } from 'app/app.constants';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import { DATE_FORMAT } from 'app/config/input.constants';
import * as dayjs from 'dayjs';
import { IExercice } from './model/exercice.model';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';
import { ApplicationConfigService } from 'app/core/config/application-config.service';

type EntityResponseType = HttpResponse<IExercice>;
type EntityArrayResponseType = HttpResponse<IExercice[]>;

@Injectable({ providedIn: 'root' })
export class ExerciceService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/exercices';
  public resourceExercicePerStructureUrl = SERVER_API_FINANCE_URL + 'api/exercices/structure';
  public resourceExerciceOpenPerStructureUrl = SERVER_API_FINANCE_URL + 'api/exercices/ouvert/structure';
  private header: HttpHeaders;

  constructor(
    private localStorage: LocalStorageService,
    private sessionStorage: SessionStorageService,
    protected http: HttpClient,
    private applicationConfigService: ApplicationConfigService
  ) {
    const valuetoken = this.localStorage.retrieve('authenticationToken') || this.sessionStorage.retrieve('authenticationToken');

    const token = `Bearer ${String(valuetoken)}`;
    this.header = new HttpHeaders().set('Authorization', token).set('Accept', 'application/json').set('Content-Type', 'application/json');
  }

  // constructor(protected http: HttpClient) {}

  create(exercice: IExercice): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(exercice);
    return this.http
      .post<IExercice>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(exercice: IExercice): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(exercice);
    return this.http
      .put<IExercice>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IExercice>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IExercice[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }
  queryByStructure(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<IExercice[]>(this.resourceExercicePerStructureUrl, { params: options, headers: this.header, observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  findExerciceOpenByStructure(structureId: number): Observable<EntityResponseType> {
    return this.http
      .get<IExercice>(`${this.resourceExerciceOpenPerStructureUrl}?structureId=${structureId}`, {
        headers: this.header,
        observe: 'response',
      })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  protected convertDateFromClient(exercice: IExercice): IExercice {
    return Object.assign({}, exercice, {
      dateDebut: exercice.dateDebut?.isValid() ? exercice.dateDebut.toJSON() : undefined,
      dateFin: exercice.dateFin?.isValid() ? exercice.dateFin.format(DATE_FORMAT) : undefined,
    });
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.dateDebut = res.body.dateDebut != null ? dayjs(res.body.dateDebut) : null;
      res.body.dateFin = res.body.dateFin != null ? dayjs(res.body.dateFin) : null;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((exercice: IExercice) => {
        exercice.dateDebut = exercice.dateDebut != null ? dayjs(exercice.dateDebut) : null;
        exercice.dateFin = exercice.dateFin != null ? dayjs(exercice.dateFin) : null;
      });
    }
    return res;
  }
}

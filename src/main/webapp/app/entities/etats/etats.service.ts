import { Injectable } from '@angular/core';
import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { HttpHeaders, HttpClient, HttpResponse, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IEtatJournalComptable } from 'app/shared/model/etats.journal-comptable';
import { IEtatCompteResultat } from 'app/shared/model/etat-compte-resultat.model';
import { EtatBalanceGenerale } from 'app/shared/model/etat-balance-generale.model';
import { BilanOuverture } from '../bilan-ouverture/model/bilan-ouverture.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import * as dayjs from 'dayjs';

type EntityArrayResponseType = HttpResponse<IEtatJournalComptable[]>;
type EntityResponseType = HttpResponse<IEtatJournalComptable>;
type EntityArrayResponseTypeEtatCompteResultat = HttpResponse<IEtatCompteResultat[]>;
type EntityArrayResponseTypeEtatBalanceGenerale = HttpResponse<EtatBalanceGenerale[]>;
type EntityArrayResponseTypeBilanOuverture = HttpResponse<BilanOuverture[]>;

@Injectable({ providedIn: 'root' })
export class EtatsService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/ecritures/journalComptable';
  public resourceUrlCompteResultat = SERVER_API_FINANCE_URL + 'api/ecritures/compteResultat';
  public resourceUrlBalanceGenerale = SERVER_API_FINANCE_URL + 'api/ecritures/balanceGenerale';
  public resourceUrlBilanOuverture = SERVER_API_FINANCE_URL + 'api/bilan-ouvertures/exercice';
  public resourceUrlBilanOuvertureExercice = SERVER_API_FINANCE_URL + 'api/bilan-ouvertures/structure/exercice';
  public resourceUrlJournalComptable = SERVER_API_FINANCE_URL + 'api/ecritures/journal-comptable';
  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  findJournalComptable(dateDebut: string, dateFin: string, structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IEtatJournalComptable[]>(
      `${this.resourceUrlJournalComptable}?dateDebut=${dateDebut}&dateFin=${dateFin}&structureId=${structureId}`,
      { headers: this.header, observe: 'response' }
    );
  }

  findCompteResultat(structureId: number, classeCode: string): Observable<EntityArrayResponseTypeEtatCompteResultat> {
    return this.http.get<IEtatCompteResultat[]>(`${this.resourceUrlCompteResultat}?structureId=${structureId}&classe=${classeCode}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findBalanceGenerale(structureId: number, typeStructureId: number): Observable<EntityArrayResponseTypeEtatCompteResultat> {
    return this.http.get<EtatBalanceGenerale[]>(
      `${this.resourceUrlBalanceGenerale}?structureId=${structureId}&typeStructureId=${typeStructureId}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  findBilanOuverture(req?: any): Observable<EntityArrayResponseTypeBilanOuverture> {
    const options = createRequestOption(req);
    return this.http.get<BilanOuverture[]>(`${this.resourceUrlBilanOuverture}`, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  findBilanOuvertureExercice(req?: any): Observable<EntityArrayResponseTypeBilanOuverture> {
    const options = createRequestOption(req);
    return this.http.get<BilanOuverture[]>(`${this.resourceUrlBilanOuvertureExercice}`, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((etat: IEtatJournalComptable) => {
        etat.dateInsert = etat.dateInsert ? dayjs(etat.dateInsert) : undefined;
      });
    }
    return res;
  }
}

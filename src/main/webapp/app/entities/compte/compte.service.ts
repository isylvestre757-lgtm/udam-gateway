import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL } from 'app/app.constants';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';
import { ICompte } from './model/compte.model';
import { createRequestOption } from 'app/core/request/request-util';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { ICategorieCompte } from 'app/shared/model/categorie-compte.model';

type EntityResponseType = HttpResponse<ICompte>;
type EntityArrayResponseType = HttpResponse<ICompte[]>;

@Injectable({ providedIn: 'root' })
export class CompteService {
  public header: HttpHeaders;
  public resourceCategorieCompteUrl = SERVER_API_FINANCE_URL + 'api/categorie-comptes';
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/comptes';
  public resourceUrlClasse = SERVER_API_FINANCE_URL + 'api/comptes/classe';
  public resourceUrlTPCRegime = SERVER_API_FINANCE_URL + 'api/comptes/tpcregime';
  public resourceUrlComptesCaisse = SERVER_API_FINANCE_URL + 'api/compte-structures/caisses';
  public resourceUrlComptesOfBank = SERVER_API_FINANCE_URL + 'api/compte-structures/banques';
  public resourceUrlComptesDuBilan = SERVER_API_FINANCE_URL + 'api/compte-structures/comptesdubilan';
  // constructor(protected http: HttpClient) {}
  constructor(
    private localStorage: LocalStorageService,
    private sessionStorage: SessionStorageService,
    protected http: HttpClient,
    private applicationConfigService: ApplicationConfigService
  ) {
    const valuetoken = this.localStorage.retrieve('authenticationToken') || this.sessionStorage.retrieve('authenticationToken');

    const token = `Bearer ${String(valuetoken)}`;
    // const token = 'Bearer eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJnZXN0aXBtNCIsImF1dGgiOiJST0xFX1VTRVIiLCJleHAiOjE2MjM3NjQ2MTZ9.D4MWpNGoJ0inwId7DP7IpSXfjVMxh8MIsGKlxbs1UUrtJspXo75PFr4VhU6Wk3Cj79RL9D0Ulf7XFsQu6-TPsw';

    this.header = new HttpHeaders().set('Authorization', token).set('Accept', 'application/json').set('Content-Type', 'application/json');
  }

  create(compte: ICompte): Observable<EntityResponseType> {
    return this.http.post<ICompte>(this.resourceUrl, compte, { headers: this.header, observe: 'response' });
  }

  update(compte: ICompte): Observable<EntityResponseType> {
    return this.http.put<ICompte>(this.resourceUrl, compte, { headers: this.header, observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ICompte>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ICompte[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
  }

  queryCompteIfFeuille(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ICompte[]>(this.resourceUrl + '/feuille', { params: options, headers: this.header, observe: 'response' });
  }

  queryCompteIfFeuilleByTypeStructure(typeStructureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompte[]>(`${this.resourceUrl}/feuille/typeStructure/${typeStructureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryCompteByTypePlanComptable(typePlanComptableId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompte[]>(`${this.resourceUrl}/typeplancomptable/${typePlanComptableId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  findComptePrincipalByTypeCompte(sousCompteId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompte[]>(`${this.resourceUrl + '/souscompteprinc'}/${sousCompteId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findCompteDivisionnaireByTypeCompte(sousCompteId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompte[]>(`${this.resourceUrl + '/souscomptediv'}/${sousCompteId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryComptesClasse(classe: string, typecompte: string): Observable<EntityArrayResponseType> {
    return this.http.get<ICompte[]>(`${this.resourceUrlClasse}?classe=${classe}&typecompte=${typecompte}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  querycomptesTPCRegime(TPCId: number, typeStructureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompte[]>(`${this.resourceUrlTPCRegime}?TPCId=${TPCId}&typeStructureId=${typeStructureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findCompteByNumCompte(numero: string): Observable<EntityArrayResponseType> {
    return this.http.get<ICompte[]>(`${this.resourceUrl + '/numero'}/${numero}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  queryCompteCaisse(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ICompte[]>(this.resourceUrl + '/code', { params: options, headers: this.header, observe: 'response' });
  }

  findCompteByTypePlanComptable(typePlanComptableId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompte[]>(`${this.resourceUrl + '/typeplancomptable'}/${typePlanComptableId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findCompteIfFeuilleByTPC(idTypePlanComptable: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompte[]>(`${this.resourceUrl + '/feuilleTPC'}/${idTypePlanComptable}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findCompteAffilieTypeCompte(niveau: number, idTypePlanComptable: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompte[]>(`${this.resourceUrl + '/compte-affilie'}?niveau=${niveau}&idTypePlanComptable=${idTypePlanComptable}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findCategorieCompte(code: string): Observable<EntityResponseType> {
    return this.http.get<ICategorieCompte>(`${this.resourceCategorieCompteUrl + '/code'}?code=${code}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  comptesByCategorie(tpcId: number, codeCategorie: string): Observable<EntityArrayResponseType> {
    return this.http.get<ICompte[]>(`${this.resourceUrl + '/categorie'}?tpcId=${tpcId}&codeCategorie=${codeCategorie}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  getComptesByStructureAndCaisses(structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompte[]>(`${this.resourceUrlComptesCaisse}/${structureId}`, { headers: this.header, observe: 'response' });
  }

  getComptesOfBankByStrcuture(structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompte[]>(`${this.resourceUrlComptesOfBank}/${structureId}`, { headers: this.header, observe: 'response' });
  }

  getComptesDuBilanByStrcuture(structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<ICompte[]>(`${this.resourceUrlComptesDuBilan}/${structureId}`, { headers: this.header, observe: 'response' });
  }
}

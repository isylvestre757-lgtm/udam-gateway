import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_FINANCE_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { IEtablissementBancaire } from './model/etablissement-bancaire.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { IStructure } from 'app/shared/model/structure.model';
import { createRequestOption } from 'app/core/request/request-util';

type EntityResponseType = HttpResponse<IEtablissementBancaire>;
type EntityArrayResponseType = HttpResponse<IEtablissementBancaire[]>;
type EntityArrayResponseStructureType = HttpResponse<IStructure[]>;

@Injectable({ providedIn: 'root' })
export class EtablissementBancaireService {
  public resourceUrl = SERVER_API_FINANCE_URL + 'api/etablissement-bancaires';
  public resourceUrlStructure = SERVER_API_ADMIN_URL + 'api/structures';

  private header: HttpHeaders;

  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  create(etablissementBancaire: IEtablissementBancaire): Observable<EntityResponseType> {
    return this.http.post<IEtablissementBancaire>(this.resourceUrl, etablissementBancaire, {
      headers: this.header,
      observe: 'response',
    });
  }

  update(etablissementBancaire: IEtablissementBancaire): Observable<EntityResponseType> {
    return this.http.put<IEtablissementBancaire>(this.resourceUrl, etablissementBancaire, {
      headers: this.header,
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IEtablissementBancaire>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }

  findStructuresByRegion(regionId: number): Observable<EntityArrayResponseStructureType> {
    return this.http.get<IStructure[]>(`${this.resourceUrlStructure}/region/${regionId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findStructuresByDepartement(departementId: number): Observable<EntityArrayResponseStructureType> {
    return this.http.get<IStructure[]>(`${this.resourceUrlStructure}/departement/${departementId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findStructuresByCommune(communeId: number): Observable<EntityArrayResponseStructureType> {
    return this.http.get<IStructure[]>(`${this.resourceUrlStructure}/commune/${communeId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findStructuresByGestionnaireAndRegion(gestionnaireId: number, regionId: number): Observable<EntityArrayResponseStructureType> {
    return this.http.get<IStructure[]>(
      `${this.resourceUrlStructure}/gestionnaire/region?structureId=${gestionnaireId}&regionId=${regionId}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  findStructuresByGestionnaireAndDepartement(gestionnaireId: number, departementId: number): Observable<EntityArrayResponseStructureType> {
    return this.http.get<IStructure[]>(
      `${this.resourceUrlStructure}/gestionnaire/departement?structureId=${gestionnaireId}&departementId=${departementId}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  findStructuresByGestionnaireAndCommune(gestionnaireId: number, communeId: number): Observable<EntityArrayResponseStructureType> {
    return this.http.get<IStructure[]>(
      `${this.resourceUrlStructure}/gestionnaire/commune?structureId=${gestionnaireId}&communeId=${communeId}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IEtablissementBancaire[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
  }
}

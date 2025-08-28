import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL, SERVER_API_GESTAM_URL } from 'app/app.constants';

import { IAdhesion } from '../../adhesion/adhesion.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IStructure } from 'app/shared/model/structure.model';
import { IUserInfos } from 'app/shared/model/userInfos';
import { ICategorie } from 'app/shared/model/categorie.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IUserTab } from 'app/shared/model/userTab.model';

type EntityResponseType = HttpResponse<IStructure>;
type EntityArrayResponseType = HttpResponse<IStructure[]>;
type EntityArrayResponseTypeUserInfos = HttpResponse<IUserInfos[]>;
type EntityArrayResponseTypeAdhesion = HttpResponse<IAdhesion[]>;

//type EntityArrayStructureFaitiereDetailsResponseType = HttpResponse<IStructureFaitiereDetails[]>;

@Injectable({
  providedIn: 'root',
})
export class AssureurService {
  public resourceUrlStructure = SERVER_API_ADMIN_URL + 'api/structures';
  public resourceUrlStructureList = SERVER_API_ADMIN_URL + 'api/structures/list';
  public resourceUrlStructureListAssureur = SERVER_API_ADMIN_URL + 'api/structures/list_assureur';
  public resourceUrlCategorie = SERVER_API_ADMIN_URL + 'api/categories/list';
  public resourceUrlTypeStructure = SERVER_API_ADMIN_URL + 'api/type-structures/list';
  public resourceUrlAffectationComptesUserStructure = SERVER_API_ADMIN_URL + 'api/affectations/comptes-list-structure';
  public resourceUrlStructureFaitiere = SERVER_API_ADMIN_URL + 'api/structures/structurefaitieres';
  public resourceUrlStructureFaitieres = SERVER_API_ADMIN_URL + 'api/structures/structurefaitier';
  public resourceUrlStructureFaitieresDetails = SERVER_API_ADMIN_URL + 'api/structures/structurefaitier-detail';
  public resourceUrlAllStructureFaitiere = SERVER_API_ADMIN_URL + 'api/structures/structurefaitieres/all';
  public resourceUrlTitulaireBeneficiaireByStructure = SERVER_API_GESTAM_URL + 'api/adhesions/titulaire-benef/structure';
  public resourceUrlComptesUserStructure = SERVER_API_ADMIN_URL + 'api/affectations/list-users/structure';
  public resourceUrlDeleteUser = SERVER_API_ADMIN_URL + 'api/personnes/deleteUser';
  private header: HttpHeaders;
  constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  queryStructure(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IStructure[]>(this.resourceUrlStructureList, { params: options, headers: this.header, observe: 'response' });
  }

  queryStructurePagination(structureId: number, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IStructure[]>(`${this.resourceUrlStructureListAssureur}/${structureId}`, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  findStructure(id: number): Observable<EntityResponseType> {
    return this.http.get<IStructure>(`${this.resourceUrlStructure}/${id}`, { headers: this.header, observe: 'response' });
  }

  createStructure(structure: IStructure): Observable<EntityResponseType> {
    return this.http.post<IStructure>(this.resourceUrlStructure, structure, { headers: this.header, observe: 'response' });
  }

  updateStructure(structure: IStructure): Observable<EntityResponseType> {
    return this.http.put<IStructure>(this.resourceUrlStructure, structure, { headers: this.header, observe: 'response' });
  }

  queryCategorie(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ICategorie[]>(this.resourceUrlCategorie, { params: options, headers: this.header, observe: 'response' });
  }

  queryTypeStructure(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ITypeStructure[]>(this.resourceUrlTypeStructure, {
      params: options,
      headers: this.header,
      observe: 'response',
    });
  }

  findStructuresByRegion(regionId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructure[]>(`${this.resourceUrlStructure}/region/${regionId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findStructuresByDepartement(departementId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructure[]>(`${this.resourceUrlStructure}/departement/${departementId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findStructuresByCommune(communeId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructure[]>(`${this.resourceUrlStructure}/commune/${communeId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findStructuresByCode(structureCode: string): Observable<EntityResponseType> {
    return this.http.get<IStructure>(`${this.resourceUrlStructure}/codeStructure/${structureCode}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findStructuresByGestionnaireAndRegion(gestionnaireId: number, regionId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructure[]>(
      `${this.resourceUrlStructure}/gestionnaire/region?structureId=${gestionnaireId}&regionId=${regionId}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  findStructuresByGestionnaireAndDepartement(gestionnaireId: number, departementId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructure[]>(
      `${this.resourceUrlStructure}/gestionnaire/departement?structureId=${gestionnaireId}&departementId=${departementId}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  findStructuresByGestionnaireAndCommune(gestionnaireId: number, communeId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructure[]>(
      `${this.resourceUrlStructure}/gestionnaire/commune?structureId=${gestionnaireId}&communeId=${communeId}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  findStructuresByGestionnaireAndMotcles(gestionnaireId: number, motCles: string): Observable<EntityArrayResponseType> {
    return this.http.get<IStructure[]>(
      `${this.resourceUrlStructure}/gestionnaire/recherche?structureId=${gestionnaireId}&${'motcles=' + motCles}`,
      {
        headers: this.header,
        observe: 'response',
      }
    );
  }

  getListAffectationsByStructure(structureId: number): Observable<EntityArrayResponseTypeUserInfos> {
    return this.http.get<IUserInfos[]>(`${this.resourceUrlAffectationComptesUserStructure}?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findListStructureByStructureFaitiere(structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructure[]>(`${this.resourceUrlStructureFaitiere}?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  findListStructureByStructureFaitieres(structureId: number, req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);

    return this.http.get<IStructure[]>(`${this.resourceUrlStructureFaitieres}?structureId=${structureId}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  /* findListStructureByStructureFaitieresDetails(
        structureId: number,
        req?: any
    ): Observable<EntityArrayStructureFaitiereDetailsResponseType> {
        const options = createRequestOption(req);

        return this.http.get<IStructureFaitiereDetails[]>(`${this.resourceUrlStructureFaitieresDetails}?structureId=${structureId}`, {
            headers: this.header,
            params: options,
            observe: 'response'
        });
    } */

  findAllStructureByStructureFaitiere(structureId: number): Observable<EntityArrayResponseType> {
    return this.http.get<IStructure[]>(`${this.resourceUrlStructureFaitiere}?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }
  findTitulaireBeneficiaireByStructure(structureId: number, req?: any): Observable<EntityArrayResponseTypeAdhesion> {
    const options = createRequestOption(req);
    const p = new HttpParams().set('structureId', `${structureId}`).set('req', options.toString());

    return this.http.get<IAdhesion[]>(this.resourceUrlTitulaireBeneficiaireByStructure, {
      params: p,
      headers: this.header,
      observe: 'response',
    });
  }

  /* getListUsersByStructure(structureId: number): Observable<EntityArrayResponseTypeUserInfos> {
        return this.http.get<IUserTab[]>(`${this.resourceUrlComptesUserStructure}?structureId=${structureId}`, {
            headers: this.header,
            observe: 'response'
        });
    } */

  getListUsersByStructure(structureId: number): Observable<EntityArrayResponseTypeUserInfos> {
    return this.http.get<IUserTab[]>(`${this.resourceUrlComptesUserStructure}?structureId=${structureId}`, {
      headers: this.header,
      observe: 'response',
    });
  }

  deleteUser(login: string): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrlDeleteUser}/${login}`, { headers: this.header, observe: 'response' });
  }
}

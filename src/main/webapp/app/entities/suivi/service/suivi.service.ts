import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ISuivi, getSuiviIdentifier } from '../suivi.model';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IConventionAssureur } from 'app/shared/model/convention-assureur.model';
import { IConventionPrestataire } from 'app/shared/model/convention-prestataire.model';
import { IMontantTotalSuiviActesFactureIndiv } from 'app/shared/model/montants-totaux-suivi-actes-indiv.model';
import { IPalmaresBenef } from 'app/shared/model/palmaresBenef.model';
import { IPalmaresPrestataire } from 'app/shared/model/palmaresPrestataire.model';
import { IPalmaresPrestaPharma } from 'app/shared/model/palmaresPrestaPharma.model';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import dayjs from 'dayjs';
import { IPalmaresUdam } from 'app/shared/model/palmaresUdam.model';
import { IPalmaresTypeBenef } from 'app/shared/model/palmaresTypeBenef.model';

// export type EntityResponseType = HttpResponse<ISuivi>;
// export type EntityArrayResponseType = HttpResponse<ISuivi[]>;
type EntityResponseType = HttpResponse<IFactureIndividuel>;
/*type EntityArrayResponseType = HttpResponse<IFactureIndividuel[]>;
type EntityArrayResponseType2 = HttpResponse<IConventionAssureur[]>;
type EntityArrayResponseType3 = HttpResponse<IConventionPrestataire[]>;
type EntityResponseType3 = HttpResponse<IMontantTotalSuiviActesFactureIndiv>;

type EntityResponseType6 = HttpResponse<String>;*/
type EntityPalmaresUdam = HttpResponse<IPalmaresUdam>;
type EntityPalmaresBenefUdam = HttpResponse<IPalmaresTypeBenef>;
// type EntityPalmaresBenef = HttpResponse<IPalmaresBenef>;
type EntityPalmarePrestataire = HttpResponse<IPalmaresPrestataire>;
// type EntityPalmarePrestatairePharma = HttpResponse<IPalmaresPrestaPharma>;

@Injectable({ providedIn: 'root' })
export class SuiviService {
  public resourceUrl = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-individuels');
  public resourceConventionsByPrestataire = this.applicationConfigService.getEndpointForBackendGestudam('api/conventions/prestataire');
  public resourceAllConventionsByAssureur = this.applicationConfigService.getEndpointForBackendGestudam('api/conventions/assureur/all');
  public resourceAdhesionConvention = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/adhesion-convention/prestataire-adherent'
  );
  public resourceEnrollement = this.applicationConfigService.getEndpointForBackendSitfac('api/adhesion-convention/enrollement');
  public resourceSuiviActes = this.applicationConfigService.getEndpointForBackendSitfac('api/detail-facture-indiv-prestas/suivi-actes');
  public resourceSuiviMedicaments = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/ordonnance-traitements/suivi-medicaments'
  );

  public resourceSuiviActesUdms = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/detail-facture-indiv-prestas/suivi-actes/udms'
  );
  public resourceSuiviMedicamentsUdms = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/ordonnance-traitements/suivi-medicaments/udms'
  );

  public resourceUrlPrestationsByLibelle = this.applicationConfigService.getEndpointForBackendAdmin('api/prestations/libelle');
  public resourceUrlPrestationsProduitsByLibelle = this.applicationConfigService.getEndpointForBackendAdmin(
    'api/prestations/produits/libelle'
  );

  public resourceUrlCreateFactureIndiv = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-individuels/details');

  public resourceUrlAdhesionByCodeAssure = this.applicationConfigService.getEndpointForBackendGestudam(
    'api/adhesions/cotisation-convention'
  );
  public resourceFactureIndvPdf = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-individuels/reportView');

  public resourceUrlAffichePdf = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-individuels/rapport-facture-indiv');

  public resourceUrlSuiviPalmaresUdam = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-individuels/palmaresUdam');

  public resourceUrlSuiviPalmaresBenefUdam = this.applicationConfigService.getEndpointForBackendSitfac('api/facture-individuels/palmaresBenefUdam');
  /*  public resourceUrlSuiviPalmaresBenefConsomateur = this.applicationConfigService.getEndpointForBackendSitfac(
      'api/facture-individuels/palmares-consomateurUdam'
    );
  public resourceUrlSuiviPalmaresBenefPrestation = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-individuels/palmares-prestationUdam'
  );*/
  public resourceUrlSuiviPalmaresBenefPrestataire = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-individuels/palmares-prestataireUdam'
  );
  public resourceUrlSuiviPalmaresBenefPrestatairePrestation = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-individuels/palmares-prestataire-prestation'
  );
  /* public resourceUrlSuiviPalmaresBenefPrestatairePharmacie = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-individuels/palmares-prestataire-pharmacie'
  );
  public resourceUrlSuiviPalmaresBenefPrestataireActePlusPrescrit = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-individuels/palmares-prestataire-actes-plusPrescrit'
  );
  public resourceUrlSuiviPalmaresBenefPrestataireActePlusCher = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-individuels/palmares-prestataire-actes-plusCher'
  );
  public resourceUrlSuiviPalmaresBenefPrestataireMedicPlusPrescrit = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-individuels/palmares-prestataire-medicament-plusPrescrit'
  );
  public resourceUrlSuiviPalmaresBenefPrestataireMedicPlusCher = this.applicationConfigService.getEndpointForBackendSitfac(
    'api/facture-individuels/palmares-prestataire-medicament-plusCher'
  );*/

  private header!: HttpHeaders;
  private headerPdf!: HttpHeaders;
  constructor(
    protected http: HttpClient,
    private authServerProvider: AuthServerProvider,
    private applicationConfigService: ApplicationConfigService
  ) {
    this.header = new HttpHeaders()
      .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json');
  }

  /* create(suivi: ISuivi): Observable<EntityResponseType> {
    return this.http.post<ISuivi>(this.resourceUrl, suivi, { observe: 'response' });
  }

  update(suivi: ISuivi): Observable<EntityResponseType> {
    return this.http.put<ISuivi>(`${this.resourceUrl}/${getSuiviIdentifier(suivi) as number}`, suivi, { observe: 'response' });
  }

  partialUpdate(suivi: ISuivi): Observable<EntityResponseType> {
    return this.http.patch<ISuivi>(`${this.resourceUrl}/${getSuiviIdentifier(suivi) as number}`, suivi, { observe: 'response' });
  }*/

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ISuivi>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  /* query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ISuivi[]>(this.resourceUrl, { params: options, observe: 'response' });
  }*/

  queryPalmaresUdam(req?: any): Observable<EntityPalmaresUdam> {
    const options = createRequestOption(req);
    return this.http.get<IPalmaresUdam>(`${this.resourceUrlSuiviPalmaresUdam}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryPalmaresTypeBenefUdam(palmaresBenef: IPalmaresTypeBenef): Observable<EntityPalmaresBenefUdam> {
    return this.http.post<IPalmaresTypeBenef>(`${this.resourceUrlSuiviPalmaresBenefUdam}`, palmaresBenef,{
      headers: this.header,
      observe: 'response',
    });
  }

  /* queryPalmaresBenefConsommateur(req?: any): Observable<EntityPalmaresBenef> {
    const options = createRequestOption(req);
    return this.http.get<IPalmaresBenef>(`${this.resourceUrlSuiviPalmaresBenefConsomateur}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryPalmaresBenefPresta(req?: any): Observable<EntityPalmarePrestataire> {
    const options = createRequestOption(req);
    return this.http.get<IPalmaresBenef>(`${this.resourceUrlSuiviPalmaresBenefPrestation}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }*/

  queryPalmaresPrestataire(req?: any): Observable<EntityPalmarePrestataire> {
    const options = createRequestOption(req);
    return this.http.get<IPalmaresPrestataire>(`${this.resourceUrlSuiviPalmaresBenefPrestataire}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryPalmaresPrestatairePrestation(req?: any): Observable<EntityPalmarePrestataire> {
    const options = createRequestOption(req);
    return this.http.get<IPalmaresPrestataire>(`${this.resourceUrlSuiviPalmaresBenefPrestatairePrestation}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  /* queryPalmaresPrestatairePharmacie(req?: any): Observable<EntityPalmarePrestatairePharma> {
    const options = createRequestOption(req);
    return this.http.get<IPalmaresPrestaPharma>(`${this.resourceUrlSuiviPalmaresBenefPrestatairePharmacie}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryPalmaresPrestataireActePlusPrescrit(req?: any): Observable<EntityPalmarePrestataire> {
    const options = createRequestOption(req);
    return this.http.get<IPalmaresPrestataire>(`${this.resourceUrlSuiviPalmaresBenefPrestataireActePlusPrescrit}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryPalmaresPrestataireActePlusCher(req?: any): Observable<EntityPalmarePrestataire> {
    const options = createRequestOption(req);
    return this.http.get<IPalmaresPrestataire>(`${this.resourceUrlSuiviPalmaresBenefPrestataireActePlusCher}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryPalmaresPrestataireMedicPlusPrescrit(req?: any): Observable<EntityPalmarePrestatairePharma> {
    const options = createRequestOption(req);
    return this.http.get<IPalmaresPrestaPharma>(`${this.resourceUrlSuiviPalmaresBenefPrestataireMedicPlusPrescrit}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }

  queryPalmaresPrestataireMedicPlusCher(req?: any): Observable<EntityPalmarePrestatairePharma> {
    const options = createRequestOption(req);
    return this.http.get<IPalmaresPrestaPharma>(`${this.resourceUrlSuiviPalmaresBenefPrestataireMedicPlusCher}`, {
      headers: this.header,
      params: options,
      observe: 'response',
    });
  }*/

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  /* addSuiviToCollectionIfMissing(suiviCollection: ISuivi[], ...suivisToCheck: (ISuivi | null | undefined)[]): ISuivi[] {
    const suivis: ISuivi[] = suivisToCheck.filter(isPresent);
    if (suivis.length > 0) {
      const suiviCollectionIdentifiers = suiviCollection.map(suiviItem => getSuiviIdentifier(suiviItem)!);
      const suivisToAdd = suivis.filter(suiviItem => {
        const suiviIdentifier = getSuiviIdentifier(suiviItem);
        if (suiviIdentifier == null || suiviCollectionIdentifiers.includes(suiviIdentifier)) {
          return false;
        }
        suiviCollectionIdentifiers.push(suiviIdentifier);
        return true;
      });
      return [...suivisToAdd, ...suiviCollection];
    }
    return suiviCollection;
  }*/
}

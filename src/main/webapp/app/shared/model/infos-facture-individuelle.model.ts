import { Moment } from 'moment';
import { IServiceoffertPrestation } from './serviceoffert-prestation.model';
import { IServicesByTypeBeneficiaire } from './services-by-type-beneficiaire.model';
import { IClient } from './client.model';
import { InfosRegimeAdhesion } from './infos-regime-adhesion';
import { FactureIndividuel } from './facture-individuel.model';
import { ITypeBeneficiaire } from './type-beneficiaire.model';

export const enum TypePiece {
  CIN = 'CIN',
  PASSEPORT = 'PASSEPORT',
}

export interface IInfosFactureIndividuelle {
  idAssure?: number;
  codeAssure?: string;
  ina?: string;
  prenom?: string;
  nom?: string;
  dateNaissance?: Moment;
  lieuNaissance?: string;
  adresse?: string;
  telephone?: string;
  piece?: string;
  typePiece?: TypePiece;
  immatriculation?: string;
  email?: string;
  genre?: string;
  profession?: string;
  typeBeneficiaireId?: number;
  typeBeneficiaire?: string;
  typeBenef?: ITypeBeneficiaire;
  dateDebutCotisation?: Moment;
  dateFinCotisation?: Moment;
  regime?: string;
  periodeCouverture?: string;
  structureAffiliationId?: number;
  structureAffiliation?: string;
  conventionId?: number;
  convention?: string;
  dateFinConvention?: Moment;
  sops?: IServiceoffertPrestation[];
  pstbsDTO?: IServicesByTypeBeneficiaire[];
  modeIdentification?: string;
  idEnrollement?: number;
  msgErreur?: string;
  client?: IClient;
  nbreRegime?: number;
  choixRegime?: string;
  infosRegimes?: InfosRegimeAdhesion[];
  factureIndividuelle?: FactureIndividuel;
}

export class InfosFactureIndividuelle implements IInfosFactureIndividuelle {
  constructor(
    public idAssure?: number,
    public codeAssure?: string,
    public ina?: string,
    public prenom?: string,
    public nom?: string,
    public dateNaissance?: Moment,
    public lieuNaissance?: string,
    public adresse?: string,
    public telephone?: string,
    public piece?: string,
    public typePiece?: TypePiece,
    public immatriculation?: string,
    public email?: string,
    public genre?: string,
    public profession?: string,
    public typeBeneficiaireId?: number,
    public structureAffiliation?: string,
    public typeBeneficiaire?: string,
    public typeBenef?: ITypeBeneficiaire,
    public dateDebutCotisation?: Moment,
    public dateFinCotisation?: Moment,
    public regime?: string,
    public periodeCouverture?: string,
    public structureAffiliationId?: number,
    public conventionId?: number,
    public convention?: string,
    public dateFinConvention?: Moment,
    public sops?: IServiceoffertPrestation[],
    public pstbsDTO?: IServicesByTypeBeneficiaire[],
    public modeIdentification?: string,
    public idEnrollement?: number,
    public msgErreur?: string,
    public client?: IClient,
    public nbreRegime?: number,
    public choixRegime?: string,
    public infosRegimes?: InfosRegimeAdhesion[]
  ) {}
}

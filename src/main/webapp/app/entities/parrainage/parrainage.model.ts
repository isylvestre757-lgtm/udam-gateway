import { Moment } from 'moment';
import { IParrain } from '../parrain/parrain.model';
import { IBeneficiaireSunu } from 'app/shared/model/beneficiaire-sunu.model';
import { IBeneficiaire } from '../beneficiaire/beneficiaire.model';

export const enum EtatParrainage {
  ENREGISTRE = 'ENREGISTRE',
  TRAITE = 'TRAITE',
}

export interface IParrainage {
  id?: number;
  montantAdhesion?: number;
  montantCotisation?: number;
  moyenPaiement?: string;
  numeroTransaction?: string;
  nombreBeneficiaire?: number;
  dateParrainage?: any;
  codeMutuelle?: string;
  etatParrainage?: EtatParrainage;
  parrain?: IParrain;
  beneficiaireSunus?: IBeneficiaireSunu[];
  beneficiaires?: IBeneficiaire[];
  typeBeneficiaireId?: string;

  typeAdhesionId?: string;
  structureId?: number;

  prenomContact?: string;

  nomContact?: string;
  telephoneContact?: string;
  adresseContact?: string;

  reference?: string;
  paimentAdhesion?: boolean;

  idRegion?: number;
  idDepartement?: number;
}

export class Parrainage implements IParrainage {
  constructor(
    public id?: number,
    public montantAdhesion?: number,
    public montantCotisation?: number,
    public moyenPaiement?: string,
    public numeroTransaction?: string,
    public nombreBeneficiaire?: number,
    public dateParrainage?: Moment,
    public codeMutuelle?: string,
    public etatParrainage?: EtatParrainage,
    public parrain?: IParrain,
    public beneficiaireSunus?: IBeneficiaireSunu[],
    public typeBeneficiaireId?: string,

    public typeAdhesionId?: string,

    public prenomContact?: string,

    public nomContact?: string,
    public telephoneContact?: string,
    public adresseContact?: string,

    public reference?: string,
    public paimentAdhesion?: boolean,
    public idRegion?: number,
    public idDepartement?: number
  ) {}
}

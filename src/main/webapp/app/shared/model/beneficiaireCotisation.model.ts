import { ITypeBeneficiaire } from './type-beneficiaire.model';

export interface IBeneficiaireCotisation {
  idBeneficiaire?: number;
  idCotisation?: number;
  codeBenef?: string;
  prenom?: string;
  nom?: string;
  dateNaissance?: Date;
  sexe?: string;
  adherent?: boolean;
  numeroPiece?: string;
  etatCarte?: string;
  typeBeneficiaire?: ITypeBeneficiaire;
  dateDebut?: Date;
  dateFin?: Date;
  isChecked?: boolean;
  aligner?: boolean | null;
  commune?: string | null;
  dateAdhesion?: Date | null;
  montantAdhesion?: number;
}

export class BeneficiaireCotisation implements IBeneficiaireCotisation {
  constructor(
    public idBeneficiaire?: number,
    public idCotisation?: number,
    public prenom?: string,
    public nom?: string,
    public dateNaissance?: Date,
    public sexe?: string,
    public adherent?: boolean,
    public numeroPiece?: string,
    public typeBeneficiaire?: ITypeBeneficiaire,
    public dateDebut?: Date,
    public dateFin?: Date,
    public isChecked?: boolean,
    public aligner?: boolean | null,
    public commune?: string | null
  ) {}
}

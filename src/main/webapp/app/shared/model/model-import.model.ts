import * as dayjs from 'dayjs';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { Relation } from 'app/entities/relation/relation.model';
import { Sexe } from 'app/entities/enumerations/sexe.model';
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { ICotisation } from 'app/entities/cotisation/cotisation.model';
import { ITitulaire } from 'app/entities/titulaire/titulaire.model';
export interface IModelImport {
  code?: string;
  nom?: string;
  prenom?: string;
  sexe?: Sexe;
  adresse?: string;
  dateNaissance?: string;
  lieuNaissance?: string;
  telephone?: string;
  typePiece?: string;
  numeroPiece?: string;
  numeroLigne?: number;
  adherent?: string;
  aligner?: boolean | string;
  lienAvecAdherent?: string;
  activitePrincipal?: string;
  structureId?: number | null;
  adhesion?: IAdhesion | null;
  userInsertId?: number | null;
  numRNU?: string;
  commune?: string | null;
  userUpdateId?: number | null;
  titulaire?: ITitulaire | null;
  dateAdhesion?: string;
  typeBeneficiaire?: string;
  region?: string;
  departement?: string;
}

export class ModelImport implements IModelImport {
  constructor(
    public code?: string,
    public nom?: string,
    public prenom?: string,
    public sexe?: Sexe,
    public adresse?: string,
    public dateNaissance?: string,
    public lieuNaissance?: string,
    public telephone?: string,
    public typePiece?: string,
    public numeroPiece?: string,
    public numeroLigne?: number,
    public adherent?: string,
    public commune?: string | null,
    public aligner?: boolean,
    public relation?: string,
    public activitePrincipal?: string,
    public structureId?: number | null,
    public adhesion?: IAdhesion | null,
    public userInsertId?: number | null,
    public numRNU?: string,
    public dateAdhesion?: string,
    public typeBeneficiaire?: string,
    //public commune?: string,
    public userUpdateId?: number | null,
    public titulaire?: ITitulaire | null
  ) {}
}

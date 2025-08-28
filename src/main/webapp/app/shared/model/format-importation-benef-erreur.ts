import * as dayjs from 'dayjs';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { Relation } from 'app/entities/relation/relation.model';
import { Sexe } from 'app/entities/enumerations/sexe.model';
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { ICotisation } from 'app/entities/cotisation/cotisation.model';
import { ITitulaire } from 'app/entities/titulaire/titulaire.model';
export interface IFormatImportationBenefErreur {
  code?: string;
  nom?: string;
  prenom?: string;
  sexe?: Sexe;
  adresse?: string;
  dateNaissance?: String;
  lieuNaissance?: string;
  telephone?: string;
  typePiece?: string;
  numeroPiece?: string;
  numeroLigne?: number;
  email?: string;
  adherent?: boolean;
  aligner?: boolean;
  enceinte?: boolean;
  relation?: string;
  activitePrincipal?: string;
  structureId?: number | null;
  adhesion?: IAdhesion | null;
  typeBeneficiaire?: ITypeBeneficiaire | null;
  numRNU?: string | null;
  commune?: string | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  titulaire?: ITitulaire | null;
  message?: string;
  dateAdhesion?: string;
  typeBenefic?: string;
  regionId?: number | null;
  departementId?: number | null;
}

export class FormatImportationBenefErreur implements IFormatImportationBenefErreur {
  constructor(
    public code: string,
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
    public email?: string,
    public adherent?: boolean,
    public enceinte?: boolean,
    public aligner?: boolean,
    public numRNU?: string,
    public relation?: string,
    public commune?: string,
    public activitePrincipal?: string,
    public message?: string,
    public regionId?: number | null,
    public departementId?: number | null
  ) {}
}

import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { Sexe } from 'app/entities/enumerations/sexe.model';
import { ICotisation } from 'app/entities/cotisation/cotisation.model';
import { IRelation } from 'app/entities/relation/relation.model';
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';

export interface IBeneficiaire {
  id?: number;
  code?: string | null;
  codeMutuelle?: string | null;
  nom?: string | null;
  prenom?: string | null;
  adresse?: string | null;
  enceinte?: boolean | null;
  dateNaissance?: Date;
  lieuNaissance?: string | null;
  telephone?: string | null;
  email?: string | null;
  sexe?: Sexe | null;
  etat?: string | null;
  photo?: string | null;
  photoContentType?: string | null;
  numeroPiece?: string | null;
  activitePrincipal?: string | null;
  structureId?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: any | null;
  dateUpdate?: any | null;
  typeBeneficiaire?: ITypeBeneficiaire | null;
  typePiece?: string | null;
  commune?: string | null;
  trancheAge?: string | null;
  cotisation?: ICotisation | null;
  adherent?: boolean;
  relation?: IRelation | null;
  adhesion?: IAdhesion | null;
  isChecked?: boolean;
  aligner?: boolean | null;
  numeroCsu?: string | null;
}

export class Beneficiaire implements IBeneficiaire {
  constructor(
    public id?: number,
    public code?: string | null,
    public codeMutuelle?: string | null,
    public nom?: string | null,
    public prenom?: string | null,
    public adresse?: string | null,
    public enceinte?: boolean | null,
    public dateNaissance?: Date,
    public lieuNaissance?: string | null,
    public telephone?: string | null,
    public email?: string | null,
    public sexe?: Sexe | null,
    public etat?: string | null,
    public photo?: string | null,
    public photoContentType?: string | null,
    public numeroPiece?: string | null,
    public activitePrincipal?: string | null,
    public structureId?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: any | null,
    public dateUpdate?: any | null,
    public typeBeneficiaire?: ITypeBeneficiaire | null,
    public typePiece?: string | null,
    public commune?: string | null,
    public trancheAge?: string | null,
    public cotisation?: ICotisation | null,
    public adherent?: boolean,
    public relation?: IRelation | null,
    public adhesion?: IAdhesion | null,
    public isChecked?: boolean,
    public aligner?: boolean | null,
    public numeroCsu?: string | null
  ) {
    this.isChecked = this.isChecked ?? false;
  }
}

export function getBeneficiaireIdentifier(beneficiaire: IBeneficiaire): number | undefined {
  return beneficiaire.id;
}

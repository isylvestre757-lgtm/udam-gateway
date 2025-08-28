import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';
import { Sexe } from 'app/entities/enumerations/sexe.model';
import { ICotisation } from 'app/entities/cotisation/cotisation.model';
import { IRelation } from 'app/entities/relation/relation.model';
import { IAdhesion } from 'app/entities/adhesion/adhesion.model';
import { ITitulaire } from 'app/entities/titulaire/titulaire.model';
import { IStructure } from 'app/shared/model/structure.model';

export interface IBeneficiaire {
  id?: number;
  code?: string | null;
  codeMutuelle?: string | null;
  nom?: string | null;
  statut?: string | null;
  prenom?: string | null;
  adresse?: string | null;
  enceinte?: boolean | null;
  dateNaissance?: any | null;
  lieuNaissance?: string | null;
  telephone?: string | null;
  email?: string | null;
  sexe?: Sexe | null;
  etat?: string | null;
  photo?: string | null;
  photoContentType?: string | null;
  numeroPiece?: string | null;
  activitePrincipal?: string | null;
  structureId?: number;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: any | null;
  dateUpdate?: any | null;
  typeBeneficiaire?: ITypeBeneficiaire | null;
  titulaire?: ITitulaire | null;
  typePiece?: string | null;
  trancheAge?: string | null;
  cotisation?: ICotisation | null;
  adherent?: boolean;
  relation?: IRelation | null;
  autreRelation?: string | null;
  adhesion?: IAdhesion | null;
  isChecked?: boolean;
  aligner?: boolean | null;
  createwhithadhesion?: boolean | null;
  dateDebutc?: string;
  dateFinc?: string;
  structure?: IStructure | null;
  commune?: string | null;
  numrnu?: string | null;
  datePEC?: string;
  regionId?: number | null;
  departementId?: number | null;
  numeroCsu?: string;
}

export class Beneficiaire implements IBeneficiaire {
  constructor(
    public id?: number,
    public code?: string | null,
    public codeMutuelle?: string | null,
    public nom?: string | null,
    public statut?: string | null,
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
    public structureId?: number,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: any | null,
    public dateUpdate?: any | null,
    public typeBeneficiaire?: ITypeBeneficiaire | null,
    public titulaire?: ITitulaire | null,
    public typePiece?: string | null,
    public trancheAge?: string | null,
    public cotisation?: ICotisation | null,
    public adherent?: boolean,
    public relation?: IRelation | null,
    public adhesion?: IAdhesion | null,
    public isChecked?: boolean,
    public aligner?: boolean | null,
    public createwhithadhesion?: boolean | null,
    public dateDebutc?: string,
    public dateFinc?: string,
    public structure?: IStructure | null,
    public commune?: string | null,
    public regionId?: number | null,
    public departementId?: number | null,
    public numeroCsu?: string // public quitter?: boolean | null
  ) {
    this.isChecked = this.isChecked ?? false;
  }
}

export function getBeneficiaireIdentifier(beneficiaire: IBeneficiaire): number | undefined {
  return beneficiaire.id;
}

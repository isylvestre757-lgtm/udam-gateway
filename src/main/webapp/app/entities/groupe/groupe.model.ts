import * as dayjs from 'dayjs';
import { ITypeGroupe } from 'app/entities/type-groupe/type-groupe.model';
import { ITypeBeneficiaire } from 'app/entities/type-beneficiaire/type-beneficiaire.model';

export interface IGroupe {
  id?: number;
  description?: string | null;
  denomination?: string | null;
  montantAcompte?: number;
  montantAdhesion?: number;
  etat?: boolean | null;
  nbrMembre?: number | null;
  userInsertId?: number | null;
  userUpdateId?: number | null;
  dateInsert?: any | null;
  dateUpdate?: dayjs.Dayjs | null;
  structureId?: number | null;
  typeGroupe?: ITypeGroupe;
  typeBeneficiaire?: ITypeBeneficiaire;
}

export class Groupe implements IGroupe {
  constructor(
    public id?: number,
    public description?: string | null,
    public denomination?: string | null,
    public montantAcompte?: number,
    public montantAdhesion?: number,
    public etat?: boolean | null,
    public nbrMembre?: number | null,
    public userInsertId?: number | null,
    public userUpdateId?: number | null,
    public dateInsert?: any | null,
    public dateUpdate?: dayjs.Dayjs | null,
    public structureId?: number | null,
    public typeGroupe?: ITypeGroupe,
    public typeBeneficiaire?: ITypeBeneficiaire
  ) {
    this.etat = this.etat ?? false;
  }
}

export function getGroupeIdentifier(groupe: IGroupe): number | undefined {
  return groupe.id;
}

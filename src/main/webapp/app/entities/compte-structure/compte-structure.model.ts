import { ICompte } from '../compte/model/compte.model';

export interface ICompteStructure {
  id?: number;
  structureId?: number;
  etat?: string;
  solde?: number;
  compte?: ICompte;
  comptes?: ICompte[];
  isChecked?: boolean;
  estFeuille?: boolean;
  montant?: number;
}

export class CompteStructure implements ICompteStructure {
  constructor(
    public id?: number,
    public structureId?: number,
    public etat?: string,
    public solde?: number,
    public compte?: ICompte,
    public comptes?: ICompte[],
    public isChecked?: boolean,
    public estFeuille?: boolean,
    public montant?: number
  ) {}
}

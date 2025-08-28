import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';

export interface IPalmaresBenef {
  nbrFacture?: number;
  idBeneficiaire?: number;
  montantTotalFacturePersonne?: number;
  beneficiaire?: IBeneficiaire;
  nbrPrestation?: number;
}

export class PalmaresBenef implements IPalmaresBenef {
  constructor(
    public nbrFacture?: number,
    public idBeneficiaire?: number,
    public montantTotalFacturePersonne?: number,
    public beneficiaire?: IBeneficiaire,
    public nbrPrestation?: number
  ) {}
}

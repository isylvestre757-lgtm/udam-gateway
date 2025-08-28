import { IBeneficiaire } from 'app/entities/beneficiaire/beneficiaire.model';

export interface IPalmaresUdam {
  nomBen?: String;
  prenomBen?: String;
  nomBenP?: String;
  prenomBenP?: String;
  montantTotalFactureBenef?: number;
  nbFacture?: number;
  nbrPrestation?: number;
  actePlusPrescritLib?: String;
  actePlusPrescritNbPrestation?: number;
  actePlusCherLib?: String;
  actePlusCherMontant?: number;
  structureLib?: String;
  nbPrestationStructure?: number;
}

export class PalmaresUdam implements IPalmaresUdam {
  constructor(
    public nomBen?: String,
    public prenomBen?: String,
    public nomBenP?: String,
    public prenomBenP?: String,
    public montantTotalFactureBenef?: number,
    public nbFacture?: number,
    public nbrPrestation?: number,
    public actePlusPrescritLib?: String,
    public actePlusPrescritNbPrestation?: number,
    public actePlusCherLib?: String,
    public actePlusCherMontant?: number,
    public structureLib?: String,
    public nbPrestationStructure?: number
  ) {}
}

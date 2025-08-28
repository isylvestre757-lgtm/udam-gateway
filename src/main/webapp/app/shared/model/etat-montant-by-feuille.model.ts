export interface IEtatMontantByFeuille {
  montant?: string;
  feuillCompteId?: number;
  feuillNumComptePrinc?: string;
  feuillClasseId?: number;
}

export class EtatMontantByFeuille implements IEtatMontantByFeuille {
  constructor(
    public montant?: string,
    public feuillCompteId?: number,
    public feuillNumComptePrinc?: string,
    public feuillClasseId?: number
  ) {}
}

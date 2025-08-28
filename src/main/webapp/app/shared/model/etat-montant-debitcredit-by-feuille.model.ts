export interface IEtatMontantDebitCreditByFeuille {
  montantDebit?: string;
  montantCredit?: string;
  feuillCompteId?: number;
  feuillNumCompte?: string;
  feuillClasseId?: number;
}

export class EtatMontantDebitCreditByFeuille implements IEtatMontantDebitCreditByFeuille {
  constructor(
    public montantDebit?: string,
    public montantCredit?: string,
    public feuillCompteId?: number,
    public feuillNumCompte?: string,
    public feuillClasseId?: number
  ) {}
}

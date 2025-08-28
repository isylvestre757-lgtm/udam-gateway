import { ICompte } from 'app/entities/compte/model/compte.model';
import { from } from 'rxjs';
import { IEtatMontantByFeuille } from './etat-montant-by-feuille.model';

export interface IEtatBalanceGenerale {
  compte?: ICompte;
  compteNumero?: string;
  montantTotalDebitN?: number;
  montantTotalCreditN?: number;
  montantTotalDebitNmoins1?: number;
  montantTotalCreditNmoins1?: number;
  listEtatMontantByFeuilleDto?: IEtatMontantByFeuille[];
}

export class EtatBalanceGenerale implements IEtatBalanceGenerale {
  constructor(
    public compte?: ICompte,
    public compteNumero?: string,
    public montantTotalDebitN?: number,
    public montantTotalCreditN?: number,
    public montantTotalDebitNmoins1?: number,
    public montantTotalCreditNmoins1?: number,
    public listEtatMontantByFeuilleDto?: IEtatMontantByFeuille[]
  ) {}
}

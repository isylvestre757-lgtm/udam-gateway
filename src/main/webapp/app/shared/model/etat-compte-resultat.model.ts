import { ICompte } from 'app/entities/compte/model/compte.model';
import { IEtatMontantByFeuille } from './etat-montant-by-feuille.model';

export interface IEtatCompteResultat {
  comptePrincipal?: ICompte;
  compteNumero?: string;
  montantTotalN?: number;
  montantTotalNmoins1?: number;
  listEtatMontantByFeuilleDto?: IEtatMontantByFeuille[];
}

export class EtatCompteResultat implements IEtatCompteResultat {
  constructor(
    public compte?: ICompte,
    public compteNumero?: string,
    public montantTotalN?: number,
    public montantTotalNmoins1?: number,
    public listEtatMontantByFeuilleDto?: IEtatMontantByFeuille[]
  ) {}
}

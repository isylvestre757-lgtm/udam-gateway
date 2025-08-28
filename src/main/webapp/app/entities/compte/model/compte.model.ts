import { IClasse } from 'app/entities/classe/model/classe.model';
import { ITypeCompte } from 'app/entities/type-compte/model/type-compte.model';
import { ITypePlanComptable } from 'app/entities/type-plan-comptable/model/type-plan-comptable.model';
import { ICategorieCompte } from 'app/shared/model/categorie-compte.model';
import { ITableValeur } from 'app/shared/model/table-valeur.model';

export interface ICompte {
  id?: number;
  numero?: string;
  libelle?: string;
  feuille?: boolean;
  compteAffilie?: ICompte;
  classe?: IClasse;
  typeCompte?: ITypeCompte;
  typePlanComptable?: ITypePlanComptable;
  isChecked?: boolean;
  categorieCompte?: ICategorieCompte;
  typeRessource?: ITableValeur;
  montant?: number;
}

export class Compte implements ICompte {
  constructor(
    public id?: number,
    public numero?: string,
    public libelle?: string,
    public feuille?: boolean,
    public compteAffilie?: ICompte,
    public classe?: IClasse,
    public typeCompte?: ITypeCompte,
    public typePlanComptable?: ITypePlanComptable,
    public isChecked?: boolean,
    public categorieCompte?: ICategorieCompte,
    public typeRessource?: ITableValeur,
    public montant?: number
  ) {
    this.feuille = this.feuille ?? false;
  }
}

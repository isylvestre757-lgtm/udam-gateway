import { ICompte } from 'app/entities/compte/model/compte.model';
import { ITypeMoyenPaiement } from 'app/entities/type-moyen-paiement/model/type-moyen-paiement.model';
import { ITypePlanComptable } from 'app/entities/type-plan-comptable/model/type-plan-comptable.model';

export interface INatureOperation {
  id?: number;
  code?: string;
  libelle?: string;
  sens?: string;
  comptePrincipal?: ICompte;
  compteSecondaire?: ICompte;
  typePlanComptable?: ITypePlanComptable;
  typeMoyenPaiement?: ITypeMoyenPaiement;
}

export class NatureOperation implements INatureOperation {
  constructor(
    public id?: number,
    public code?: string,
    public libelle?: string,
    public sens?: string,
    public comptePrincipal?: ICompte,
    public compteSecondaire?: ICompte,
    public typePlanComptable?: ITypePlanComptable,
    public typeMoyenPaiement?: ITypeMoyenPaiement
  ) {}
}

import { IOrdonnance } from './ordonnance.model';
import { IPrestation } from './prestation.model';

export interface IDetailOrdonnancePresta {
  id?: number;
  prestationId?: number;
  prestation?: IPrestation;
  montant?: number;
  quantitePrescrite?: number;
  quantiteRestante?: number;
  quantiteFournie?: number;
  ordonnance?: IOrdonnance;

  tauxCouverture?: number;
  tiersPayant?: number;
  ticketModerateur?: number;
}

export class DetailOrdonnancePresta implements IDetailOrdonnancePresta {
  constructor(
    public id?: number,
    public prestationId?: number,
    public prestation?: IPrestation,
    public montant?: number,
    public quantitePrescrite?: number,
    public quantiteRestante?: number,
    public quantiteFournie?: number,
    public ordonnance?: IOrdonnance,
    public tauxCouverture?: number,
    public tiersPayant?: number,
    public ticketModerateur?: number
  ) {}
}

import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IForfait } from './model/forfait.model';

export interface IDetailFactureIndivForfait {
  id?: number;
  montant?: number;
  tauxCouverture?: number;
  forfaitId?: number;
  forfait?: IForfait;
  factureIndividuel?: IFactureIndividuel;
}

export class DetailFactureIndivForfait implements IDetailFactureIndivForfait {
  constructor(
    public id?: number,
    public montant?: number,
    public tauxCouverture?: number,
    public forfaitId?: number,
    public forfait?: IForfait,
    public factureIndividuel?: IFactureIndividuel
  ) {}
}

import { PrestationDTO } from './prestation.model';
import { IPrestationProduitStock } from './prestation-produit-stock.model';
import { ITarif } from './tarif.model';

export interface IPrestationsProduits {
  prestations?: PrestationDTO[];
  produits?: IPrestationProduitStock[];
  tarifs?: ITarif[];
}

export class PrestationsProduits implements IPrestationsProduits {
  constructor(public prestations?: PrestationDTO[], public produits?: IPrestationProduitStock[]) {}
}

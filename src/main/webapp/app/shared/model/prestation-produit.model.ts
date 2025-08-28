import { IProduit } from 'app/shared/model/produit.model';

export interface IPrestationProduit {
  id?: number;
  quantite?: number;
  prestationId?: number;
  produit?: IProduit;
}

export class PrestationProduit implements IPrestationProduit {
  constructor(public id?: number, public quantite?: number, public prestationId?: number, public produit?: IProduit) {}
}
